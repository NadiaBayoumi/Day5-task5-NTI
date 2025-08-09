// Create an empty array
let items = [];

// Create - Add item
function createItem(newItem) {
    if (newItem && newItem.trim() !== "") {
        items.push(newItem.trim());
        display("Item added: " + newItem);
    } else {
        display("No value entered.");
    }
}

// Read - Show items
function readItems() {
    if (items.length === 0) {
        display("No items found.");
    } else {
        let list = "Current items:\n";
        items.forEach((item, index) => {
            list += index + ": " + item + "\n";
        });
        display(list);
    }
}

// Update - Edit item
function updateItem(index, newValue) {
    index = parseInt(index, 10);
    if (!isNaN(index) && index >= 0 && index < items.length && newValue && newValue.trim() !== "") {
        display('Item "' + items[index] + '" updated to "' + newValue + '"');
        items[index] = newValue.trim();
    } else {
        display("Invalid update data.");
    }
}

// Delete - Remove item
function deleteItem(index) {
    index = parseInt(index, 10);
    if (!isNaN(index) && index >= 0 && index < items.length) {
        display("Item deleted: " + items[index]);
        items.splice(index, 1);
    } else {
        display("Invalid item index.");
    }
}

// Display message on the page
function display(message) {
    const outputElement = document.getElementById("output");
    if (outputElement) {
        outputElement.textContent = message;
    } else {
        console.error("Element with id='output' not found.");
    }
}