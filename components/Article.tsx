/** Readable explanatory text under a tool. Gives search engines (and students) real content to read. */
export default function Article({ children }: { children: React.ReactNode }) {
  return (
    <article className="mx-auto mb-14 w-full max-w-160 text-[1rem] leading-relaxed text-muted [&_b]:text-ink [&_h2]:heading [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-[1.5rem] [&_h2]:leading-tight [&_h2]:text-ink [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol>li]:mb-1.5 [&_p]:mb-3 [&_.formula]:my-4 [&_.formula]:rounded-xl [&_.formula]:bg-tint [&_.formula]:px-4 [&_.formula]:py-3 [&_.formula]:font-semibold [&_.formula]:text-accent">
      {children}
    </article>
  );
}
