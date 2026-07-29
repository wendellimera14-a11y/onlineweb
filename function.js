function copyFlag() {
    const flag = 'flag{r0b0ts_d0nt_kn0w_sh1t}';
    const btn = document.querySelector('.copy-btn');

    // Use clipboard API with fallback
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(flag).then(() => {
            btn.textContent = 'Copied!';
            btn.classList.add('copied');
            setTimeout(() => {
                btn.textContent = 'Copy Flag';
                btn.classList.remove('copied');
            }, 2000);
        }).catch(() => fallbackCopy(flag, btn));
    } else {
        fallbackCopy(flag, btn);
    }
}

function fallbackCopy(text, btn) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
            btn.textContent = 'Copy Flag';
            btn.classList.remove('copied');
        }, 2000);
    } catch (e) {
        btn.textContent = 'Copy failed';
        setTimeout(() => {
            btn.textContent = 'Copy Flag';
            btn.classList.remove('copied');
        }, 2000);
    }
    document.body.removeChild(textarea);
}
 