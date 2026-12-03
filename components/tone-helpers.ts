import { Tone } from '@/lib/talentflow-data';

export function borderTextTone(tone: Tone): string {
  switch (tone) {
    case 'secondary':
      return 'border-secondary text-secondary';
    case 'success':
      return 'border-success text-success';
    case 'warning':
      return 'border-warning text-warning';
    case 'primary':
      return 'border-primary text-primary';
    default:
      return 'border-outline text-on-surface-variant';
  }
}

export function textTone(tone: Tone): string {
  switch (tone) {
    case 'secondary':
      return 'text-secondary';
    case 'success':
      return 'text-success';
    case 'warning':
      return 'text-warning';
    case 'primary':
      return 'text-primary';
    default:
      return 'text-on-surface-variant';
  }
}

export function borderTone(tone: Tone): string {
  switch (tone) {
    case 'secondary':
      return 'border-secondary';
    case 'success':
      return 'border-success';
    case 'warning':
      return 'border-warning';
    case 'primary':
      return 'border-primary';
    default:
      return 'border-outline';
  }
}
