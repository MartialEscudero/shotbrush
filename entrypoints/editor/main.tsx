import { EditorPage } from 'shotbrush-core/editor/EditorPage';
import { Credit } from '@/components/Credit';
import { SupportLinks } from '@/components/SupportLinks';
import { Loader } from '@/components/Loader';
import { Logo } from '@/components/Logo';
import { renderPage } from '@/components/render-page';

const id = new URLSearchParams(location.search).get('id');

renderPage(
  () => (
    <EditorPage
      id={id}
      Logo={Logo}
      Loader={Loader}
      footer={
        <>
          <SupportLinks />
          <Credit />
        </>
      }
    />
  ),
  {
    follow: false,
  },
);
