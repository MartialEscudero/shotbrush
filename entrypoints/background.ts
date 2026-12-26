import {
  answerCaptureMessage,
  captureFromShortcut,
  forgetTabCapture,
  isCaptureCommand,
  openMenu,
} from 'shotbrush-core/capture/background';
import { isCaptureMessage } from 'shotbrush-core/capture/messages';
import { answerEditorMessage } from 'shotbrush-core/editor/background';
import { forgetEditorTab } from 'shotbrush-core/utils/editor-images';
import { isEditorMessage } from 'shotbrush-core/utils/editor-messages';
import { errorMessage } from 'shotbrush-core/utils/error-message';
import { browser } from 'wxt/browser';
import { defineBackground } from 'wxt/utils/define-background';
import { app } from '@/utils/app';

function reportError(error: unknown): void {
  console.error('ShotBrush:', error);
}

export default defineBackground(() => {
  // Firefox still has the older name: its build uses Manifest V2.
  (browser.action ?? browser.browserAction).onClicked.addListener(() => {
    openMenu(app).catch(reportError);
  });

  browser.commands.onCommand.addListener((command) => {
    if (isCaptureCommand(command)) {
      captureFromShortcut(command, app).catch(reportError);
    }
  });

  browser.tabs.onRemoved.addListener((tabId) => {
    forgetTabCapture(tabId);
    forgetEditorTab(tabId);
  });

  browser.runtime.onMessage.addListener((message: unknown, sender, sendResponse) => {
    if (sender.id !== browser.runtime.id) {
      return;
    }
    const answer = isCaptureMessage(message)
      ? answerCaptureMessage(message, sender, app)
      : isEditorMessage(message)
        ? answerEditorMessage(message, sender, app)
        : null;
    if (answer === null) {
      return;
    }
    answer.then(
      (value) => sendResponse({ value }),
      (error: unknown) => {
        reportError(error);
        sendResponse({ error: errorMessage(error) });
      },
    );
    // Keeps the channel open for the asynchronous answer, in every browser.
    return true;
  });
});
