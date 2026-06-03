'use client';
import React from 'react';
import { getEmailBadge, getSpamBadge, getConfidenceColor } from '@/lib/utils';
import { EmailStatus, SpamRisk } from '@/types';

export function EmailBadge({ status }: { status: EmailStatus }) {
  const { label, className } = getEmailBadge(status);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 9px', borderRadius: 20, fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap',
    }} className={className}>{label}</span>
  );
}

export function SpamBadge({ risk }: { risk: SpamRisk }) {
  const { label, className } = getSpamBadge(risk);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 9px', borderRadius: 20, fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap',
    }} className={className}>{label}</span>
  );
}

export function ConfidenceBar({ value }: { value: number }) {
  const color = getConfidenceColor(value);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontSize: 12, fontWeight: 600, color, minWidth: 34 }}>{value}%</span>
      <div style={{ flex: 1, height: 4, background: '#F3F4F6', borderRadius: 20, overflow: 'hidden', minWidth: 60 }}>
        <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: 20 }} />
      </div>
    </div>
  );
}

export function StatCard({ label, value, sub, subUp, color }: {
  label: string; value: string | number; sub?: string; subUp?: boolean; color?: string;
}) {
  return (
    <div style={{
      background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12,
      padding: '16px 20px', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: color || '#0091D1' }} />
      <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.4px', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: '#111827', lineHeight: 1 }}>{typeof value === 'number' ? value.toLocaleString() : value}</div>
      {sub && (
        <div style={{ fontSize: 11, color: '#6B7280', marginTop: 5 }}>
          <span style={{ color: subUp ? '#10B981' : '#EF4444' }}>{sub}</span>
        </div>
      )}
    </div>
  );
}

export function Badge({ children, variant = 'default' }: { children: React.ReactNode; variant?: string }) {
  const styles: Record<string, React.CSSProperties> = {
    default: { background: '#F3F4F6', color: '#374151' },
    blue: { background: '#EFF8FF', color: '#0369A1' },
    green: { background: '#F0FDF4', color: '#166534' },
    orange: { background: '#FFF7ED', color: '#9A3412' },
    purple: { background: '#FAF5FF', color: '#6B21A8' },
    red: { background: '#FEF2F2', color: '#991B1B' },
  };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', padding: '3px 9px',
      borderRadius: 20, fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap',
      ...styles[variant],
    }}>{children}</span>
  );
}

export function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div style={{ position: 'relative' }}>
      <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', fontSize: 14, color: '#9CA3AF' }}>⌕</span>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder || 'Search...'}
        style={{
          paddingLeft: 32, paddingRight: 12, paddingTop: 8, paddingBottom: 8,
          border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13,
          fontFamily: 'Poppins, sans-serif', color: '#111827', background: '#fff',
          width: 220, outline: 'none',
        }}
      />
    </div>
  );
}

export function TableWrap({ title, count, actions, children }: {
  title: React.ReactNode; count?: number; actions?: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, overflow: 'hidden' }}>
      <div style={{
        padding: '14px 20px', borderBottom: '1px solid #E5E7EB',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#FAFAFA'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#111827' }}>
          {title}
          {count !== undefined && (
            <span style={{ background: '#EFF8FF', color: '#0091D1', fontSize: 11, padding: '2px 9px', borderRadius: 20, fontWeight: 600 }}>
              {count.toLocaleString()}
            </span>
          )}
        </div>
        {actions && <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>{actions}</div>}
      </div>
      <div style={{ overflowX: 'auto' }}>{children}</div>
    </div>
  );
}

export function DataTable({ headers, rows }: { headers: string[]; rows: React.ReactNode[][] }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th key={i} style={{
              padding: '10px 16px', fontSize: 11, fontWeight: 600, color: '#6B7280',
              textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB',
              textTransform: 'uppercase', letterSpacing: '.3px', whiteSpace: 'nowrap'
            }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ borderBottom: i < rows.length - 1 ? '1px solid #F9FAFB' : 'none' }}>
            {row.map((cell, j) => (
              <td key={j} style={{ padding: '11px 16px', fontSize: 12, color: '#111827', verticalAlign: 'middle' }}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
        {rows.length === 0 && (
          <tr>
            <td colSpan={headers.length} style={{ padding: '40px', textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>
              No data found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export function Btn({ children, onClick, variant = 'primary', small }: {
  children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' | 'ghost'; small?: boolean;
}) {
  const styles: Record<string, React.CSSProperties> = {
    primary: { background: '#0091D1', color: '#fff', border: 'none' },
    secondary: { background: '#fff', color: '#FF7A10', border: '1px solid #FF7A10' },
    ghost: { background: '#fff', color: '#374151', border: '1px solid #E5E7EB' },
  };
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: small ? '6px 12px' : '8px 16px',
        borderRadius: 8, cursor: 'pointer', fontSize: small ? 12 : 13,
        fontFamily: 'Poppins, sans-serif', fontWeight: 500, whiteSpace: 'nowrap',
        ...styles[variant],
      }}
    >{children}</button>
  );
}

export function CompanyAvatar({ name }: { name: string }) {
  const colors = ['#0091D1','#FF7A10','#10B981','#8B5CF6','#EF4444','#F59E0B','#06B6D4','#EC4899'];
  const idx = name.charCodeAt(0) % colors.length;
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <div style={{
      width: 34, height: 34, borderRadius: 8, background: colors[idx],
      color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 11, fontWeight: 700, flexShrink: 0
    }}>{initials}</div>
  );
}
