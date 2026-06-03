import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { EmailStatus, SpamRisk } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getEmailBadge(status: EmailStatus) {
  const map: Record<EmailStatus, { label: string; className: string }> = {
    valid: { label: '✓ Valid', className: 'bg-green-100 text-green-800' },
    risky: { label: '⚠ Risky', className: 'bg-yellow-100 text-yellow-800' },
    'catch-all': { label: '∞ Catch-All', className: 'bg-purple-100 text-purple-800' },
    invalid: { label: '✗ Invalid', className: 'bg-red-100 text-red-800' },
    unknown: { label: '? Unknown', className: 'bg-gray-100 text-gray-600' },
  };
  return map[status] || map.unknown;
}

export function getSpamBadge(risk: SpamRisk) {
  const map: Record<SpamRisk, { label: string; className: string }> = {
    safe: { label: '✓ Safe to Send', className: 'bg-green-100 text-green-800' },
    medium: { label: '⚠ Medium Risk', className: 'bg-yellow-100 text-yellow-800' },
    high: { label: '✗ High Risk', className: 'bg-red-100 text-red-800' },
    'do-not-send': { label: '⊘ Do Not Send', className: 'bg-gray-100 text-gray-700' },
  };
  return map[risk] || map['medium'];
}

export function getConfidenceColor(conf: number) {
  if (conf >= 80) return '#10B981';
  if (conf >= 60) return '#F59E0B';
  return '#EF4444';
}

export function getRoleBadgeClass(role: string) {
  if (['Founder', 'CEO', 'Owner', 'Co-Founder', 'Managing Director'].includes(role)) {
    return 'bg-blue-100 text-blue-800';
  }
  if (['HR Manager', 'Head of People', 'Talent Manager', 'Recruitment Manager', 'People Manager', 'Operations Manager'].includes(role)) {
    return 'bg-green-100 text-green-800';
  }
  return 'bg-orange-100 text-orange-800';
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function getCompanyInitials(name: string) {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

const colors = ['#0091D1','#FF7A10','#10B981','#8B5CF6','#EF4444','#F59E0B','#06B6D4','#EC4899','#84CC16','#6366F1'];
export function getCompanyColor(name: string) {
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

export function exportToCSV(data: Record<string, unknown>[], filename: string) {
  if (!data.length) return;
  const headers = Object.keys(data[0]);
  const rows = data.map(row =>
    headers.map(h => {
      const val = row[h] ?? '';
      const str = String(val).replace(/"/g, '""');
      return str.includes(',') || str.includes('"') || str.includes('\n') ? `"${str}"` : str;
    }).join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
