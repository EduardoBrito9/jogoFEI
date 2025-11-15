const T_E = 0, T_O = 1, T_C = 2, T_EN = 3, T_L = 4; 

class Mapa {
    constructor(cx, tSize) {
        this.cx = cx;
        this.tSize = tSize;
        this.grid = this.makeMap();
        this.cols = this.grid[0].length;
        this.rows = this.grid.length;
    }

    makeMap() {
        return [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 2, 0, 4, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1], 
            [1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1],
            [1, 4, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1],
            [1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 1, 0, 0, 1], 
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 3, 1],
            [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ];
    }

    getTileType(x, y) {
        if (y < 0 || y >= this.rows || x < 0 || x >= this.cols) return T_O; 
        return this.grid[y][x];
    }

    draw() {
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                const type = this.grid[y][x];
                const dx = x * this.tSize, dy = y * this.tSize;

    
                this.cx.fillStyle = (type === T_O) ? '#2A2A2A' : '#555'; 
                this.cx.fillRect(dx, dy, this.tSize, this.tSize);
    
                switch (type) {
                    case T_E:
                        this.cx.fillStyle = '#FFD700'; 
                        this.cx.fillRect(dx + this.tSize / 2 - 2, dy, 4, this.tSize);
                        this.cx.fillRect(dx, dy + this.tSize / 2 - 2, this.tSize, 4);
                        break;
                    case T_L:
                        this.cx.fillStyle = '#654321'; 
                        this.cx.fillRect(dx, dy, this.tSize, this.tSize);
                        break;
                    case T_C: 
                        this.cx.fillStyle = '#FFC300'; 
                        this.cx.fillRect(dx + this.tSize / 4, dy + this.tSize / 4, this.tSize / 2, this.tSize / 2);
                        break;
                    case T_EN: 
                        this.cx.fillStyle = '#3CB371'; 
                        this.cx.beginPath();
                        this.cx.arc(dx + this.tSize / 2, dy + this.tSize / 2, this.tSize / 3, 0, 2 * Math.PI);
                        this.cx.fill();
                        break;
                }
            }
        }
    }
}