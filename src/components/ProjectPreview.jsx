export default function ProjectPreview({ project }) {
  if (project.previewType === 'image' && project.image) {
    return (
      <div className="relative h-52 w-full overflow-hidden border-b border-[#C6A15B]/20 bg-[#0D0709]">
        <img
          src={project.image}
          alt={`${project.title} workspace preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0809] via-transparent to-transparent opacity-80" />
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full overflow-hidden border-b border-[#C6A15B]/20 bg-gradient-to-br from-[#230710] via-[#10070B] to-[#080808] p-5">
      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
        {project.previewType === 'courierx' && (
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#C6A15B]/20 bg-[#080808]/75 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#C6A15B]">TRACKING #CRX-408921</span>
              <span className="rounded-full bg-[#64152B]/60 px-2.5 py-0.5 font-mono text-[10px] text-[#F3EFE8]">
                IN_TRANSIT
              </span>
            </div>
            <div className="my-2 flex items-center gap-2">
              {['BOOKED', 'PICKED_UP', 'IN_TRANSIT', 'DELIVERED'].map((step, i) => (
                <div key={step} className="flex flex-1 flex-col items-center gap-1.5">
                  <div
                    className={`h-2 w-full rounded-full ${
                      i <= 2 ? 'bg-gradient-to-r from-[#64152B] to-[#C6A15B]' : 'bg-[#2A151C]'
                    }`}
                  />
                  <span className="font-mono text-[8px] tracking-wider text-[#B8B0A4]">
                    {step}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-[#C6A15B]/10 pt-2 text-[10px] text-[#B8B0A4]">
              <span>MVC · Express + MongoDB</span>
              <span className="text-[#C6A15B]">Chart.js Fleet Analytics</span>
            </div>
          </div>
        )}

        {project.previewType === 'nexus' && (
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#C6A15B]/20 bg-[#080808]/75 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#DFC083]">NEXUS · IN-BROWSER RAG</span>
              <span className="font-mono text-[10px] text-[#B8B0A4]">TF-IDF + Cosine</span>
            </div>
            <div className="space-y-2">
              <div className="w-4/5 rounded-lg bg-[#3B0A18]/50 px-3 py-1.5 text-[11px] text-[#F3EFE8]">
                &ldquo;Summarize the document&rsquo;s key findings with citations.&rdquo;
              </div>
              <div className="ml-auto w-5/6 rounded-lg border border-[#C6A15B]/25 bg-[#160A0F] px-3 py-1.5 text-[10px] text-[#B8B0A4]">
                Retrieved 3 chunks via local cosine search{' '}
                <span className="font-mono text-[#C6A15B]">[chunk-02, chunk-05]</span>
              </div>
            </div>
            <div className="flex gap-2 font-mono text-[9px] text-[#C6A15B]/80">
              <span>PDF.js</span>
              <span>·</span>
              <span>Mammoth</span>
              <span>·</span>
              <span>HTML5 Canvas</span>
            </div>
          </div>
        )}

        {project.previewType === 'rulebook' && (
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#C6A15B]/20 bg-[#080808]/75 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#C6A15B]">2-STAGE RETRIEVAL</span>
              <span className="font-mono text-[10px] text-[#B8B0A4]">ChromaDB</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg border border-[#C6A15B]/15 bg-[#3B0A18]/35 p-2">
                <div className="font-mono text-[10px] text-[#DFC083]">Stage 1</div>
                <div className="mt-1 text-[10px] text-[#F3EFE8]">MiniLM-L6-v2</div>
              </div>
              <div className="rounded-lg border border-[#C6A15B]/15 bg-[#3B0A18]/35 p-2">
                <div className="font-mono text-[10px] text-[#DFC083]">Fetch k=10</div>
                <div className="mt-1 text-[10px] text-[#F3EFE8]">Vector Search</div>
              </div>
              <div className="rounded-lg border border-[#C6A15B]/40 bg-[#64152B]/45 p-2">
                <div className="font-mono text-[10px] text-[#DFC083]">Stage 2</div>
                <div className="mt-1 text-[10px] text-[#F3EFE8]">Cross-Encoder</div>
              </div>
            </div>
            <div className="font-mono text-[10px] text-[#B8B0A4]">
              ms-marco-MiniLM-L-6-v2 · Top-5 Reranked
            </div>
          </div>
        )}

        {project.previewType === 'philosophy' && (
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#C6A15B]/20 bg-[#080808]/75 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#C6A15B]">CORPUS GROUNDED</span>
              <span className="font-mono text-[10px] text-[#B8B0A4]">PyMuPDF</span>
            </div>
            <div className="rounded-lg border-l-2 border-[#C6A15B] bg-[#3B0A18]/30 p-2.5">
              <div className="font-display text-sm italic text-[#F3EFE8]">
                Arthashastra &amp; Bhagavad Gita Compendium
              </div>
              <div className="mt-1 font-mono text-[10px] text-[#B8B0A4]">
                900-word chunks · 150-word overlap · cosine threshold
              </div>
            </div>
            <div className="flex items-center justify-between font-mono text-[10px] text-[#DFC083]">
              <span>sources: [&quot;page 14 (page-14-chunk-1)&quot;]</span>
            </div>
          </div>
        )}

        {project.previewType === 'expense' && (
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#C6A15B]/20 bg-[#080808]/75 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#C6A15B]">RBAC LEDGER</span>
              <span className="rounded-full border border-[#C6A15B]/30 px-2 py-0.5 font-mono text-[10px] text-[#DFC083]">
                JWT + MongoDB
              </span>
            </div>
            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between rounded bg-[#3B0A18]/40 px-2.5 py-1 text-[#F3EFE8]">
                <span>Role: Admin</span>
                <span className="text-[#C6A15B]">All Expenses</span>
              </div>
              <div className="flex justify-between rounded bg-[#180A10] px-2.5 py-1 text-[#B8B0A4]">
                <span>Role: User</span>
                <span>Scoped CRUD</span>
              </div>
            </div>
            <div className="font-mono text-[10px] text-[#B8B0A4]">
              Category Filtering · Running Totals
            </div>
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0809]/60 via-transparent to-transparent" />
    </div>
  );
}
