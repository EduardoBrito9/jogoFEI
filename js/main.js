let c, cx, map, car; 
let fim = true;
const T_SIZE = 30;

function atualizaHUD(msg) {
    const status = document.getElementById('statusMessage');
    document.getElementById('fuelCount').innerText = car.fuel;
    status.innerText = msg || (car.pkg ? "Entregar!" : "Coletar.");

    if (fim) {
        document.getElementById('startButton').innerText = "Jogar Novamente";
        document.getElementById('startButton').disabled = false;
        status.style.color = (car.fuel > 0) ? 'green' : 'red';
    } else {
        document.getElementById('startButton').innerText = "a caminho...";
        document.getElementById('startButton').disabled = true;
        status.style.color ='orange';
    }
}

function loop() {
    if (fim) return;
    
    cx.clearRect(0, 0, c.width, c.height);
    map.draw(); 
    car.draw(); 

    if (car.fuel <= 0) {
        fim = true;
        atualizaHUD("Fim de Jogo: Sem Combustível!");
        return;
    }

    car.moving = false; 
    requestAnimationFrame(loop);
}

function comeca() {
    c = document.getElementById('gameCanvas');
    cx = c.getContext('2d');
    
    map = new Mapa(cx, T_SIZE);
    car = new Veiculo(map); 

    c.width = map.cols * T_SIZE; 
    c.height = map.rows * T_SIZE; 

    fim = false;
    document.removeEventListener('keydown', entrada);
    document.addEventListener('keydown', entrada);

    loop();
    atualizaHUD("Coletar o pacote!");
}

function entrada(e) {
    if (fim) return;
    e.preventDefault(); 

    let mov = '';

    switch (e.key.toLowerCase()) {
        case 'arrowup': case 'w': mov = car.move(0, -1); break;
        case 'arrowdown': case 's': mov = car.move(0, 1); break;
        case 'arrowleft': case 'a': mov = car.move(-1, 0); break;
        case 'arrowright': case 'd': mov = car.move(1, 0); break;
        default: return;
    }

    if (mov === 'collected') {
        atualizaHUD("Pacote Coletado! Corra para o destino.");
    } else if (mov === 'victory') {
        fim = true;
        atualizaHUD("Entrega Concluída! Você Venceu!");
    } else if (mov === 'moved') {
        atualizaHUD(); 
    }
}

document.getElementById('startButton').addEventListener('click', comeca);