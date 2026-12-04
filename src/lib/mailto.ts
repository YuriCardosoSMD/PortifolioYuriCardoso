import { profile } from '../data/profile';

export function buildMailtoHref(params: {
  name: string;
  company: string;
  topicLabel: string;
  timeline: string;
  message: string;
}): string {
  const subject = `[Portfólio] ${params.topicLabel} — ${params.name}`;
  const lines = [
    `Nome: ${params.name}`,
    params.company ? `Empresa/Contexto: ${params.company}` : null,
    params.timeline ? `Prazo estimado: ${params.timeline}` : null,
    '',
    params.message,
  ].filter((line): line is string => line !== null);

  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
