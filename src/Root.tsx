import App from './App';
import { ProjectDetailPage, ProjectsPage } from './Projects';
import { usePath } from './router';

export default function Root() {
  const path = usePath();

  if (path === '/projects') return <ProjectsPage />;

  if (path.startsWith('/projects/')) {
    let slug = path.slice('/projects/'.length);
    try {
      slug = decodeURIComponent(slug);
    } catch {
      /* keep raw slug */
    }
    return <ProjectDetailPage slug={slug} />;
  }

  return <App />;
}
