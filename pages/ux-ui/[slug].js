import NoomadCase from '@/components/NoomadCase';
import ShowcaseCase from '@/components/ShowcaseCase';
import UxUiContact from '@/components/UxUiContact';
import { uxUiProjects } from '@/data/uxUiProjects';

const pageProps = { homeHref: '/ux-ui', projectContact: true };

export default function UxUiCase({ slug }) {
  const index = uxUiProjects.findIndex((project) => project.slug === slug);
  const project = uxUiProjects[index];
  const next = uxUiProjects[index + 1]?.href;

  if (slug === 'noomad') {
    return (
      <NoomadCase pageProps={pageProps} next={next}>
        <UxUiContact />
      </NoomadCase>
    );
  }

  return (
    <ShowcaseCase
      title={project.pageTitle}
      icon={project.icon}
      description={project.description}
      sections={project.sections}
      navigation={{ previous: uxUiProjects[index - 1]?.href, next }}
      pageProps={pageProps}
    >
      <UxUiContact />
    </ShowcaseCase>
  );
}

export function getStaticPaths() {
  return {
    paths: uxUiProjects.map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return uxUiProjects.some(({ slug }) => slug === params.slug)
    ? { props: { slug: params.slug } }
    : { notFound: true };
}
