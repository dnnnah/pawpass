import './editor-icon.css';

const paths = {
  profile: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm6 5h6m-6 4h6m-6 3h4M7 9h.01M7 13h.01',
  paw: 'M12 13c-2.8 0-5.8 3.2-5.8 5.4 0 1.8 1.5 2.6 3.2 1.8.9-.4 1.7-.6 2.6-.6s1.7.2 2.6.6c1.7.8 3.2 0 3.2-1.8 0-2.2-3-5.4-5.8-5.4ZM7 9a1.7 2.2-20 1 1-3.3.8A1.7 2.2-20 0 1 7 9Zm4-3a1.7 2.2 0 1 1-3.4 0A1.7 2.2 0 0 1 11 6Zm5.4 0A1.7 2.2 0 1 1 13 6a1.7 2.2 0 0 1 3.4 0Zm3.9 3.8a1.7 2.2 20 1 1-3.3-.8 1.7 2.2 20 0 1 3.3.8Z',
  photo: 'M5 7h3l1.5-2h5L16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm10.5 6.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z',
  heart: 'M12 20s-8-4.8-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.2-8 10-8 10Z',
  health: 'M4.4 12C2 7 7 3 10.3 5.7L12 7l1.7-1.3C17 3 22 7 19.6 12c-1.4 3-4.8 5.9-7.6 8-2.8-2.1-6.2-5-7.6-8ZM3 12h5l1.7-3 2.3 6 1.7-3H21',
  document: 'M6 3h8l4 4v14H6V3Zm8 0v5h4m-9 4h6m-6 4h6',
  phone: 'm5 4 3-.8 2.3 4.6-2.2 2.3a15 15 0 0 0 5.8 5.8l2.2-2.2 4.7 2.3L20 19c-.4 1.5-2.2 2-3.8 1.5A20 20 0 0 1 3.5 7.8C3 6.2 3.5 4.4 5 4Z',
  eye: 'M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6ZM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-4.7 0a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0Z',
  qr: 'M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h3v3h3m-6 3h3m3 0v.01M20 14v.01M7 7v.01M17 7v.01M7 17v.01',
  account: 'M15.2 8a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0ZM5 20v-1.5a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V20',
  shield: 'M12 3 5 6v5c0 4.7 2.8 8.2 7 10 4.2-1.8 7-5.3 7-10V6l-7-3Zm-3 9 2 2 4-4',
  house: 'm3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6',
  alert: 'M12 3 2.8 20h18.4L12 3Zm0 6v4m0 3.5v.01',
} as const;

export function EditorIcon({ kind, className }: { kind: keyof typeof paths; className?: string }) {
  const classes = ['editor-icon', `editor-icon--${kind}`, className].filter(Boolean).join(' ');
  return (
    <svg className={classes} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[kind]} />
    </svg>
  );
}
