/* Shared decorative background; not an AI model. */
function createNeuralNetwork() {
    const container = $('#neuralBg');
    const nodes = [];
    const numNodes = 20;
    // Create nodes
    for (let i = 0; i < numNodes; i++) {
        const node = $('<div class="neural-node"></div>');
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        node.css({
            left: x + '%',
            top: y + '%'
        });
        container.append(node);
        nodes.push({element: node, x: x, y: y});
    }
    // Create connections between nearby nodes
    nodes.forEach((node1, i) => {
        nodes.forEach((node2, j) => {
            if (i < j) {
                const distance = Math.sqrt(
                    Math.pow(node2.x - node1.x, 2) +
                    Math.pow(node2.y - node1.y, 2)
                );
                if (distance < 30) {
                    const connection = $('<div class="neural-connection"></div>');
                    const angle = Math.atan2(node2.y - node1.y, node2.x - node1.x) * 180 / Math.PI;
                    connection.css({
                        left: node1.x + '%',
                        top: node1.y + '%',
                        width: distance + '%',
                        transform: 'rotate(' + angle + 'deg)',
                        animationDelay: Math.random() * 3 + 's'
                    });
                    container.append(connection);
                }
            }
        });
    });
}
