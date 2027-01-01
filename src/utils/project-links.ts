import type { Project } from '../data/portfolio';

export function getProjectLinks(project: Project) {
  const links = project.links ?? [];
  const demonstration = links.find(link => /demonstração/i.test(link.label));
  const repository = links.find(link => /repositório/i.test(link.label));

  return {
    actions: [
      ...(demonstration ? [{ ...demonstration, label: 'Abrir demonstração' }] : []),
      ...(repository ? [{ ...repository, label: 'Ver código' }] : []),
    ],
    resources: links.filter(link => link !== demonstration && link !== repository),
  };
}
