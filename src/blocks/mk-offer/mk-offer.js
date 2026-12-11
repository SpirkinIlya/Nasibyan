document.querySelectorAll('[data-countdown]').forEach((timer) => {
    const deadline = Date.parse(timer.dataset.countdown);
    const value = timer.querySelector('[data-countdown-value]');

    if (!Number.isFinite(deadline) || !value) return;

    timer.hidden = false;

    const format = (number) => String(number).padStart(2, '0');

    const update = () => {
        const remaining = Math.max(
            0,
            Math.ceil((deadline - Date.now()) / 1000)
        );

        const hours = Math.floor(remaining / 3600);
        const minutes = Math.floor((remaining % 3600) / 60);
        const seconds = remaining % 60;

        value.textContent = [
            format(hours),
            format(minutes),
            format(seconds)
        ].join(':');

        if (remaining === 0) {
            timer.hidden = true;
            return false;
        }

        return true;
    };

    if (update()) {
        const interval = setInterval(() => {
            if (!update()) clearInterval(interval);
        }, 1000);
    }
});