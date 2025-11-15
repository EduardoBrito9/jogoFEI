class Veiculo {
    constructor(mapa) {
        this.map = mapa;
        this.x = 1; 
        this.y = 1; 
        this.fuel = 54;
        this.pkg = false; 
        this.moving = false;
    }

    move(dx, dy) {
        if (this.fuel <= 0 || this.moving) return;

        const nx = this.x + dx;
        const ny = this.y + dy;
        const type = this.map.getTileType(nx, ny); 

        if (type === T_O) return; 
        
        this.x = nx;
        this.y = ny;
        this.fuel -= 2;

        if (type === T_L) this.fuel -= 6;
        
        this.moving = true;

        if (type === T_C && !this.pkg) {
            this.pkg = true;
            this.map.grid[ny][nx] = T_E; 
            return 'collected';
        } 
        
        if (type === T_EN && this.pkg) {
            return 'victory';
        }

        return 'moved';
    }

    draw() {
        const dx = this.x * this.map.tSize;
        const dy = this.y * this.map.tSize;
        const size = this.map.tSize;

        this.map.cx.fillStyle = '#B22222';
        this.map.cx.fillRect(dx + 3, dy + 3, size - 6, size - 6);
        
        this.map.cx.fillStyle = '#A9A9A9'; 
        this.map.cx.fillRect(dx + 6, dy + 6, size - 12, size - 12); 
        
       
        if (this.pkg) {
            this.map.cx.fillStyle = '#FFA500'; 
            this.map.cx.fillRect(dx + size / 4, dy + size / 2 - 2, size / 2, size / 4);
        }
    }
}