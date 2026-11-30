(function () {
    var d = document.getElementById('cd-d'),
        h = document.getElementById('cd-h'),
        m = document.getElementById('cd-m'),
        sec = document.getElementById('cd-s'),
        ms = document.getElementById('cd-ms'),
        title = document.getElementById('ny-title');

    function pad(n, len) {
        n = String(n);
        while (n.length < len) n = '0' + n;
        return n;
    }

    function tick() {
        var now = new Date();
        var target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
        var diff = target - now;

        title.textContent = 'До Нового ' + target.getFullYear() + ' года осталось';

        d.textContent  = pad(Math.floor(diff / 86400000), 2);
        h.textContent  = pad(Math.floor(diff / 3600000) % 24, 2);
        m.textContent  = pad(Math.floor(diff / 60000) % 60, 2);
        sec.textContent = pad(Math.floor(diff / 1000) % 60, 2);
        ms.textContent = pad(diff % 1000, 3);

        requestAnimationFrame(tick);
    }
    tick();
})();
