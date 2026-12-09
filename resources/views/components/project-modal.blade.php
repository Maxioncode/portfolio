<div id="case-study-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" class="fixed inset-0 z-50 hidden items-center justify-center p-4 sm:p-6 bg-zinc-950/60">
    <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl">
        <div class="sticky top-0 z-10 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <div>
                <span id="modal-category" class="font-mono text-xs"></span>
                <span id="modal-year" class="font-mono text-xs text-zinc-400"></span>
            </div>
            <button id="close-modal-btn" aria-label="Close Case Study" class="p-2">Close</button>
        </div>
        <div class="p-6 space-y-6">
            <h3 id="modal-title" class="text-2xl font-semibold"></h3>
            <p id="modal-subtitle" class="text-sm text-zinc-600 dark:text-zinc-400"></p>
            <div id="modal-diagram"></div>
            <p id="modal-problem"></p>
            <p id="modal-solution"></p>
            <ul id="modal-features"></ul>
            <div id="modal-stack" class="flex flex-wrap gap-2"></div>
            <a id="modal-repo-link" target="_blank" rel="noopener noreferrer">View on GitHub</a>
        </div>
    </div>
</div>
