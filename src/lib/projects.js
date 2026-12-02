const modules = import.meta.glob('../content/projects/*.md', { eager: true });
export const projects = Object.entries(modules)
  .filter(([path]) => !path.endsWith('/sph.md'))
  .map(([path, { frontmatter, Content }]) => ({
    slug: path.split('/').pop().replace(/\.md$/, ''),
    ...frontmatter,
    Content
  }))
  .sort((a, b) => (a.priority ?? Infinity) - (b.priority ?? Infinity));
export const featuredProjects = projects.filter(project => project.priority !== undefined);
export const groups = ['游戏开发', '图形学与软件工程'];
