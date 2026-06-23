// State Management
let currentDS = 'array';
let dsData = [12, 45, 78]; // Initial sample database array

const descriptions = {
    array: {
        title: "Array Visualization",
        desc: "A contiguous memory space structure. Elements are indexed starting from 0.",
        primary: "Insert", secondary: "Delete"
    },
    linkedlist: {
        title: "Linked List Visualization",
        desc: "A linear collection of data elements called nodes, where each node points to the next.",
        primary: "Insert (Tail)", secondary: "Delete (Head)"
    },
    stack: {
        title: "Stack (LIFO)",
        desc: "Last In, First Out. Elements are pushed onto the top and popped off from the top.",
        primary: "Push", secondary: "Pop"
    },
    queue: {
        title: "Queue (FIFO)",
        desc: "First In, First Out. Elements enqueue at the rear and dequeue from the front.",
        primary: "Enqueue", secondary: "Dequeue"
    }
};

// Fixed explicit element binding context to bypass old deprecated global tracking bugs
function switchDS(dsType, btnElement) {
    currentDS = dsType;
    
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');
    }

    document.getElementById('ds-title').innerText = descriptions[dsType].title;
    document.getElementById('ds-description').innerText = descriptions[dsType].desc;
    document.getElementById('btn-primary').innerText = descriptions[dsType].primary;
    document.getElementById('btn-secondary').innerText = descriptions[dsType].secondary;

    const idxInput = document.getElementById('index-input');
    idxInput.style.display = (dsType === 'array') ? 'inline-block' : 'none';

    document.getElementById('operation-explanation').innerHTML = `Switched to <span class="highlight-alt">${descriptions[dsType].title}</span>. Current structure contains ${dsData.length} items.`;

    render();
}

function render() {
    const canvas = document.getElementById('visualizer-canvas');
    canvas.innerHTML = ''; 
    
    canvas.className = 'canvas'; 
    if (currentDS === 'stack') canvas.classList.add('stack-layout');

    dsData.forEach((value, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'node-wrapper';

        const nodeContainer = document.createElement('div');
        nodeContainer.className = 'node-container';

        if (currentDS === 'stack' && index === dsData.length - 1) {
            createTagElement(nodeContainer, 'TOP');
        } else if (currentDS === 'queue') {
            if (index === 0) createTagElement(nodeContainer, 'FRONT');
            if (index === dsData.length - 1 && dsData.length > 1) createTagElement(nodeContainer, 'REAR');
        }

        const node = document.createElement('div');
        node.className = 'node';
        node.id = `node-${index}`; // ID tagged for unique selection styling if necessary
        node.innerText = value;
        nodeContainer.appendChild(node);

        if (currentDS === 'array') {
            const idxLabel = document.createElement('div');
            idxLabel.className = 'node-index';
            idxLabel.innerText = `[${index}]`;
            nodeContainer.appendChild(idxLabel);
        }

        wrapper.appendChild(nodeContainer);

        if (currentDS === 'linkedlist') {
            const arrow = document.createElement('div');
            arrow.className = 'arrow';
            arrow.innerHTML = index === dsData.length - 1 ? '➔ <span style="color:#f87171">NULL</span>' : '➔';
            wrapper.appendChild(arrow);
        }

        canvas.appendChild(wrapper);
    });
}

function createTagElement(container, text) {
    const tag = document.createElement('div');
    tag.className = 'node-tag';
    tag.innerText = text;
    container.appendChild(tag);
}

function setExplanation(text) {
    const expText = document.getElementById('operation-explanation');
    expText.innerHTML = text;
}

// Handler: Insert / Push / Enqueue Operations
function handlePrimaryAction() {
    const valInput = document.getElementById('element-input');
    const idxInput = document.getElementById('index-input');
    const val = parseInt(valInput.value);

    if (isNaN(val)) {
        alert("Please enter a valid numeric value.");
        return;
    }

    let explanationHTML = '';

    switch (currentDS) {
        case 'array':
            const idx = parseInt(idxInput.value);
            if (!isNaN(idx) && idx >= 0 && idx <= dsData.length) {
                dsData.splice(idx, 0, val);
                explanationHTML = `<strong>Array Insert:</strong> Value <span class="highlight">${val}</span> was successfully inserted at <span class="highlight-alt">position number ${idx + 1}</span> (Index <code>[${idx}]</code>). Structurally, all items to its right shifted down 1 memory address slot.`;
            } else {
                dsData.push(val);
                const pos = dsData.length;
                explanationHTML = `<strong>Array Push:</strong> Value <span class="highlight">${val}</span> was appended to the end at <span class="highlight-alt">position number ${pos}</span> (Index <code>[${pos - 1}]</code>).`;
            }
            break;
            
        case 'linkedlist':
            dsData.push(val);
            const llPos = dsData.length;
            explanationHTML = `<strong>Linked List Insert:</strong> Node containing value <span class="highlight">${val}</span> was successfully connected at <span class="highlight-alt">position number ${llPos}</span> (Tail node boundary).`;
            break;

        case 'stack':
            dsData.push(val);
            const stackPos = dsData.length;
            explanationHTML = `<strong>Stack Push:</strong> Pushed value <span class="highlight">${val}</span> onto the stack array layout frame at <span class="highlight-alt">position number ${stackPos}</span>. This node is now tracked as the new top pointer.`;
            break;

        case 'queue':
            dsData.push(val);
            const queuePos = dsData.length;
            explanationHTML = `<strong>Queue Enqueue:</strong> Added value <span class="highlight">${val}</span> behind the linear layout at <span class="highlight-alt">position number ${queuePos}</span> (Rear queue tracking marker).`;
            break;
    }
    
    valInput.value = '';
    idxInput.value = '';
    setExplanation(explanationHTML);
    render();
}

// Handler: Delete / Pop / Dequeue Operations
function handleSecondaryAction() {
    if (dsData.length === 0) {
        setExplanation(`<span style="color:#f87171; font-weight:bold;">Underflow Error!</span> Structure contains 0 components. Removal failed.`);
        return;
    }

    let explanationHTML = '';

    switch (currentDS) {
        case 'array':
            const idxInput = document.getElementById('index-input');
            const idx = parseInt(idxInput.value);
            if (!isNaN(idx) && idx >= 0 && idx < dsData.length) {
                const removed = dsData[idx];
                dsData.splice(idx, 1);
                explanationHTML = `<strong>Array Delete:</strong> Discarded element <span class="highlight">${removed}</span> directly out from <span class="highlight-alt">position number ${idx + 1}</span> (Index <code>[${idx}]</code>). Items trailing right moved down to fill the gap.`;
            } else {
                const initialLength = dsData.length;
                const popped = dsData.pop();
                explanationHTML = `<strong>Array Pop:</strong> Removed the ultimate item <span class="highlight">${popped}</span> from <span class="highlight-alt">position number ${initialLength}</span> (Index <code>[${initialLength - 1}]</code>).`;
            }
            idxInput.value = '';
            break;

        case 'linkedlist':
            const llRemoved = dsData.shift();
            explanationHTML = `<strong>Linked List Delete:</strong> Severed node holding value <span class="highlight">${llRemoved}</span> away from <span class="highlight-alt">position number 1</span> (Head node tracking frame).`;
            break;

        case 'stack':
            const oldStackLength = dsData.length;
            const poppedVal = dsData.pop();
            explanationHTML = `<strong>Stack Pop:</strong> Popped value <span class="highlight">${poppedVal}</span> away from the structure at <span class="highlight-alt">position number ${oldStackLength}</span> (Top Frame location).`;
            break;

        case 'queue':
            const dequeuedVal = dsData.shift();
            explanationHTML = `<strong>Queue Dequeue:</strong> Processed value <span class="highlight">${dequeuedVal}</span> out from <span class="highlight-alt">position number 1</span> (Front queue lane exit boundary).`;
            break;
    }
    
    setExplanation(explanationHTML);
    render();
}

// NEW Handler: Search Elements Engine ("Found at Position")
function handleSearchAction() {
    const valInput = document.getElementById('element-input');
    const val = parseInt(valInput.value);

    if (isNaN(val)) {
        alert("Please enter a valid numeric value to search.");
        return;
    }

    if (dsData.length === 0) {
        setExplanation(`<strong>Search Result:</strong> The data structure is empty. Unable to query target.`);
        return;
    }

    let foundIndex = -1;
    
    // Linear Search traversal routine matching standard layout processing
    for (let i = 0; i < dsData.length; i++) {
        if (dsData[i] === val) {
            foundIndex = i;
            break;
        }
    }

    let explanationHTML = '';
    if (foundIndex !== -1) {
        explanationHTML = `<strong>Search Result:</strong> Target value <span class="highlight">${val}</span> was successfully <strong>found at position number ${foundIndex + 1}</strong> (Zero-based Index: <code>[${foundIndex}]</code>) using a sequential look-up scan.`;
    } else {
        explanationHTML = `<strong>Search Result:</strong> Value <span class="highlight">${val}</span> was <span style="color:#f87171; font-weight:bold;">not found</span> anywhere inside this layout after verifying all ${dsData.length} item records.`;
    }

    valInput.value = '';
    setExplanation(explanationHTML);
}

window.onload = () => {
    render();
};