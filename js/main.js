// --- DESTINOS ---
const destinos = ["Cancún", "Dubái", "París", "Roma", "Tokio", "Maldivas", "Bali", "Londres", "Nueva York", "Cusco", "Madrid", "Punta Cana", "Barcelona", "Sídney", "El Cairo"];
const container = document.getElementById('destinos-container');
destinos.forEach((d, i) => {
    container.innerHTML += `
        <div class="dest-card">
            <div style="height:180px; background:url('https://picsum.photos/id/${10+i}/400/300') center/cover"></div>
            <div style="padding:15px">
                <h3>${d}</h3>
                <button onclick="addToCart('${d}', ${500+i*50})" style="width:100%; padding:10px; background:#0a1f3d; color:white; border:none; border-radius:5px; margin-top:10px; cursor:pointer;">Seleccionar</button>
            </div>
        </div>`;
});

// --- CARRITO ---
let cart = [];
function toggleCart() { document.getElementById('cart-sidebar').classList.toggle('active'); }
function addToCart(n, p) {
    cart.push({n, p});
    updateCart();
    if(!document.getElementById('cart-sidebar').classList.contains('active')) toggleCart();
}
function updateCart() {
    document.getElementById('cart-badge').innerText = cart.length;
    document.getElementById('cart-items').innerHTML = cart.map(i => `<div class="cart-item"><span>${i.n}</span> <b>$${i.p}</b></div>`).join('');
    document.getElementById('cart-total').innerText = "$" + cart.reduce((a,b) => a + b.p, 0);
}
function checkout() {
    window.open(`https://wa.me/51999888777?text=Mi Plan de Viaje: ${cart.map(i=>i.n).join(', ')}`);
}

// --- AVION SCROLL Y NUBES ---
const plane = document.getElementById('scroll-plane');
window.addEventListener('scroll', () => {
    let scroll = window.scrollY;
    let percent = scroll / (document.documentElement.scrollHeight - window.innerHeight);
    if(scroll > 200) {
        plane.style.display = 'block';
        plane.style.left = (percent * 100) + "vw";
        plane.style.top = "50%";
        if(Math.random() > 0.8) createCloud(plane.offsetLeft, plane.offsetTop + 20);
    }
});
function createCloud(x, y) {
    const c = document.createElement('div');
    c.className = 'cloud-particle';
    c.style.left = x + "px"; c.style.top = y + "px";
    c.style.width = c.style.height = (Math.random()*40+20)+"px";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1000);
}

// --- JUEGO CON OBSTÁCULOS (NUBES NEGRAS) ---
let gameRunning = false;
let score = 0;
function showGame() {
    document.getElementById('game-intro').style.display = 'none';
    document.getElementById('game-active').style.display = 'block';
    gameRunning = true;
    score = 0;
    runGame();
}

function runGame() {
    const bird = document.getElementById('bird');
    const canvas = document.getElementById('game-canvas');
    let bY = 120, grav = 0;

    // Loop principal
    const loop = setInterval(() => {
        if(!gameRunning) return clearInterval(loop);
        grav += 0.25; bY += grav;
        bird.style.top = bY + "px";
        bird.style.transform = `rotate(${grav * 3}deg)`;

        if(bY > 260 || bY < 0) endGame();
    }, 20);

    canvas.onmousedown = canvas.ontouchstart = (e) => { e.preventDefault(); grav = -5; };

    // Generar Obstáculos (Nubes de tormenta)
    const obsInterval = setInterval(() => {
        if(!gameRunning) return clearInterval(obsInterval);
        const ob = document.createElement('div');
        ob.className = 'obstacle';
        ob.innerHTML = "☁️"; // Puedes usar ⛈️ para más nivel
        ob.style.top = Math.random() * 250 + "px";
        canvas.appendChild(ob);

        let obX = -60;
        const obMove = setInterval(() => {
            obX += 5;
            ob.style.right = obX + "px";
            
            // Colisión
            let bR = bird.getBoundingClientRect();
            let oR = ob.getBoundingClientRect();
            if(oR.left < bR.right && oR.right > bR.left && oR.top < bR.bottom && oR.bottom > bR.top) {
                endGame();
            }

            if(obX > 450) { 
                clearInterval(obMove); ob.remove(); 
                score++; document.getElementById('current-score').innerText = score;
            }
        }, 20);
    }, 1500);
}

function endGame() {
    gameRunning = false;
    alert("¡Turbulencia! Score: " + score);
    document.getElementById('game-active').style.display = 'none';
    document.getElementById('game-intro').style.display = 'block';
}

function closeGameModal() { gameRunning = false; document.getElementById('game-modal').style.display = 'none'; }

// Inactividad
let idle = 0;
document.onmousemove = () => idle = 0;
setInterval(() => {
    idle++;
    if(idle == 20) document.getElementById('game-modal').style.display = 'flex';
}, 1000);