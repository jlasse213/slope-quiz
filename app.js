function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generatePoints() {
    let x1 = getRandomInt(-10, 10);
    let y1 = getRandomInt(-10, 10);
    let x2 = x1;
    // Ensure x2 != x1 to avoid vertical line
    while (x2 === x1) {
        x2 = getRandomInt(-10, 10);
    }
    let y2 = getRandomInt(-10, 10);
    return { x1, y1, x2, y2 };
}

function calculateSlope(x1, y1, x2, y2) {
    return (y2 - y1) / (x2 - x1);
}

function displayQuestion() {
    points = generatePoints();
    document.getElementById('question').textContent = `What is the slope of the line passing through the points (${points.x1}, ${points.y1}) and (${points.x2}, ${points.y2})?`;
    document.getElementById('answer').value = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('solution').style.display = 'none';
}
function drawGraph(x1, y1, x2, y2) {
    const canvas = document.getElementById('graph');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set up scale
    const min = -10, max = 10;
    const size = canvas.width;
    const scale = size / (max - min);
    const toCanvas = (x, y) => [
        (x - min) * scale,
        size - (y - min) * scale
    ];

    // Draw grid
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = min; i <= max; i++) {
        // vertical
        ctx.beginPath();
        ctx.moveTo((i - min) * scale, 0);
        ctx.lineTo((i - min) * scale, size);
        ctx.stroke();
        // horizontal
        ctx.beginPath();
        ctx.moveTo(0, (i - min) * scale);
        ctx.lineTo(size, (i - min) * scale);
        ctx.stroke();
    }

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    // y-axis
    ctx.beginPath();
    ctx.moveTo((0 - min) * scale, 0);
    ctx.lineTo((0 - min) * scale, size);
    ctx.stroke();
    // x-axis
    ctx.beginPath();
    ctx.moveTo(0, (0 - min) * scale);
    ctx.lineTo(size, (0 - min) * scale);
    ctx.stroke();

    // Draw line segment
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    const [cx1, cy1] = toCanvas(x1, y1);
    const [cx2, cy2] = toCanvas(x2, y2);
    ctx.moveTo(cx1, cy1);
    ctx.lineTo(cx2, cy2);
    ctx.stroke();

    // Draw points
    ctx.fillStyle = '#d90429';
    ctx.beginPath();
    ctx.arc(cx1, cy1, 6, 0, 2 * Math.PI);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx2, cy2, 6, 0, 2 * Math.PI);
    ctx.fill();

    // Draw labels
    ctx.fillStyle = '#222';
    ctx.font = 'bold 14px Arial';
    ctx.fillText(`(${x1}, ${y1})`, cx1 + 8, cy1 - 8);
    ctx.fillText(`(${x2}, ${y2})`, cx2 + 8, cy2 - 8);
}

function displayQuestion() {
    points = generatePoints();
    document.getElementById('question').textContent = `What is the slope of the line passing through the points (${points.x1}, ${points.y1}) and (${points.x2}, ${points.y2})?`;
    document.getElementById('answer').value = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('solution').style.display = 'none';
    drawGraph(points.x1, points.y1, points.x2, points.y2);
}
let points = {};
displayQuestion();

document.getElementById('checkBtn').addEventListener('click', function() {
    const userAnswer = parseFloat(document.getElementById('answer').value);
    const correctSlope = calculateSlope(points.x1, points.y1, points.x2, points.y2);
    if (isNaN(userAnswer)) {
        document.getElementById('feedback').textContent = 'Please enter a valid number.';
        return;
    }
    if (Math.abs(userAnswer - correctSlope) < 0.0001) {
        document.getElementById('feedback').textContent = 'Correct!';
    } else {
        document.getElementById('feedback').textContent = 'Incorrect. Try again or see the solution.';
    }
});

document.getElementById('showSolutionBtn').addEventListener('click', function() {
    const correctSlope = calculateSlope(points.x1, points.y1, points.x2, points.y2);
    const solutionText = `Slope = (y₂ - y₁) / (x₂ - x₁) = (${points.y2} - ${points.y1}) / (${points.x2} - ${points.x1}) = ${(points.y2 - points.y1)} / ${(points.x2 - points.x1)} = ${correctSlope}`;
    document.getElementById('solution').textContent = solutionText;
    document.getElementById('solution').style.display = 'block';
});
document.getElementById('newQuestionBtn').addEventListener('click', function() {
    displayQuestion();
});
