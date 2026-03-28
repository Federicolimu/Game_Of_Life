const filas = 25;
const columnas = 25;

let corriendo = false;
let velocidad = 200;
let mousePresionado = false;

// matriz
let matriz = Array.from({ length: filas }, () =>
    Array(columnas).fill(0)
);

const grid = document.getElementById("grid");
grid.style.gridTemplateColumns = `repeat(${columnas}, 1fr)`
grid.style.gridTemplateRows = `repeat(${filas}, 1fr)`

// guardar celdas para NO recrearlas
let celdas = [];

//crear grid SOLO UNA VEZ
function crearGrid() {
    grid.innerHTML = "";
    celdas = [];

    for (let i = 0; i < filas; i++) {
        let filaCeldas = [];

        for (let j = 0; j < columnas; j++) {
            const celda = document.createElement("div");
            celda.classList.add("cell", "dead");

            // click individual
            celda.addEventListener("mousedown", () => {
                mousePresionado = true;
                toggleCelda(i, j);
            });

            // arrastrar
            celda.addEventListener("mouseover", () => {
                if (mousePresionado) {
                    toggleCelda(i, j);
                }
            });

            grid.appendChild(celda);
            filaCeldas.push(celda);
        }

        celdas.push(filaCeldas);
    }

    document.body.addEventListener("mouseup", () => {
        mousePresionado = false;
    });
}

//actualizar SOLO colores (NO recrear grid)
function actualizarGrid() {
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            celdas[i][j].classList.toggle("alive", matriz[i][j] === 1);
            celdas[i][j].classList.toggle("dead", matriz[i][j] === 0);
        }
    }
}

//cambiar celda
function toggleCelda(i, j) {
    matriz[i][j] = matriz[i][j] ? 0 : 1;
    actualizarGrid();
}

//vecinos
function contarVecinos(i, j) {
    const dirs = [
        [-1,0], [-1,1], [0,1], [1,1],
        [1,0], [1,-1], [0,-1], [-1,-1]
    ];

    let contador = 0;

    for (let [df, dc] of dirs) {
        let ni = i + df;
        let nj = j + dc;

        if (ni >= 0 && ni < filas && nj >= 0 && nj < columnas) {
            if (matriz[ni][nj] === 1) contador++;
        }
    }

    return contador;
}

//siguiente generación
function siguiente() {
    let nueva = matriz.map(fila => [...fila]);

    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {

            let vecinos = contarVecinos(i, j);

            if (matriz[i][j] === 1 && (vecinos === 2 || vecinos === 3)) {
                nueva[i][j] = 1;
            } else if (matriz[i][j] === 0 && vecinos === 3) {
                nueva[i][j] = 1;
            } else {
                nueva[i][j] = 0;
            }
        }
    }

    matriz = nueva;
}

//loop
function loop() {
    if (!corriendo) return;

    siguiente();
    actualizarGrid();

    setTimeout(loop, velocidad);
}

//controles
function toggle() {
    corriendo = !corriendo;
    if (corriendo) loop();
}

function reset() {
    matriz = Array.from({ length: filas }, () =>
        Array(columnas).fill(0)
    );
    actualizarGrid();
}

function randomGrid() {
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            matriz[i][j] = Math.random() > 0.7 ? 1 : 0;
        }
    }
    actualizarGrid();
}

function cambiarVelocidad() {
    if (velocidad === 200) velocidad = 100;
    else if (velocidad === 100) velocidad = 50;
    else velocidad = 200;
}

//iniciar
crearGrid();
actualizarGrid();