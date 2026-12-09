// --- 5. Toast Feedback, Copy Text & CV Download ---
        function showToast(message) {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            toast.className = 'pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-lg border border-zinc-800 dark:border-zinc-200 bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-950 text-xs font-mono shadow-lg animate-slide-up';
            toast.innerHTML = `
                <i data-lucide="check-circle-2" class="w-4 h-4 shrink-0"></i>
                <span>${message}</span>
            `;
            container.appendChild(toast);
            lucide.createIcons();

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(8px)';
                toast.style.transition = 'all 0.25s ease';
                setTimeout(() => toast.remove(), 250);
            }, 3000);
        }

        function copyText(value, label = 'Value') {
            // Reliable fallback clipboard copy compatible with sandboxed iframes
            const tempInput = document.createElement('input');
            tempInput.value = value;
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                document.execCommand('copy');
                showToast(`${label} (${value}) copied to clipboard`);
            } catch (err) {
                showToast(`${label}: ${value}`);
            }
            document.body.removeChild(tempInput);
        }

        function downloadCv() {
            showToast('Downloading Nasser-Maxion-CV.pdf...');
            const a = document.createElement('a');
            a.href = 'public/docs/Nasser-Maxion-CV.pdf';
            a.download = 'Nasser-Maxion-CV.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }
