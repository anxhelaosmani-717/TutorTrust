export default function Seal({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M24 2l4.6 4.2 6.2-.9 2.3 5.8 5.8 2.3-.9 6.2L46 24l-4.2 4.6.9 6.2-5.8 2.3-2.3 5.8-6.2-.9L24 46l-4.6-4.2-6.2.9-2.3-5.8-5.8-2.3.9-6.2L2 24l4.2-4.6-.9-6.2 5.8-2.3 2.3-5.8 6.2.9z"
        fill="var(--brass)"
      />
      <circle cx="24" cy="24" r="14" fill="var(--ink)" />
      <path d="M17.5 24.5l4.5 4.5 8.5-9" stroke="var(--brass-light)" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
