const API = "https://script.google.com/macros/s/AKfycbwuUxYbIHTAhNxeCx2zAhyqII2l27huCkNDHQx8srLsjNFhRCMDYBRhRDDqpYYW_DXS/exec";
let mode = "BR";
let cache = { master: [], regs: [], config: {} };

async function load() {
    const r = await fetch(API); cache = await r.json(); render();
}

function render() {
    document.getElementById('pAmt').innerText = "₹ " + (mode === "BR" ? cache.config.brPrize : cache.config.csPrize);
    document.getElementById('mTitle').innerText = mode + " TOURNAMENT";
    document.getElementById('mDisp').innerText = mode;
    document.getElementById('mTable').innerText = mode;
    document.getElementById('regTitle').innerText = mode;

    const lb = document.getElementById('lBody'); lb.innerHTML = "";
    cache.master.slice(1).forEach((row, i) => {
        if(row[2] === mode && ["Verified", "Win", "Loss"].includes(row[8])) {
            lb.innerHTML += `<tr><td>${i+1}</td><td style="color:var(--b)">${row[1]}</td><td>${mode==="BR"?row[7]:row[6]}</td><td>${row[8]}</td></tr>`;
        }
    });

    const rb = document.getElementById('rBody'); rb.innerHTML = "";
    cache.regs.slice(1).reverse().forEach(reg => {
        if(reg[1] === mode && reg[6] === "Waiting") {
            rb.innerHTML += `<tr><td>${reg[2]}</td><td>${reg[3]}</td><td style="color:orange">PENDING</td></tr>`;
        }
    });
}

function setMode(m) {
    mode = m;
    document.getElementById('brB').classList.toggle('active', m === 'BR');
    document.getElementById('csB').classList.toggle('active', m === 'CS');
    render();
}

function toggleMusic() {
    const m = document.getElementById('bgMusic');
    const b = document.getElementById('musicBtn');
    if(m.paused) { m.play(); b.innerText="🔊 ON"; } else { m.pause(); b.innerText="🔇 OFF"; }
}

load(); setInterval(load, 30000);