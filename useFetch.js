const div = document.getElementById("container");
const button = document.getElementById("btn");

const h2 = document.createElement("h2");
h2.textContent = "Loading...";

let cart = [];

async function display() {
    try {
        // Clear previous table if button is clicked again
        div.innerHTML = "";
        div.appendChild(h2);

        const serverdata = await fetch("https://fakestoreapi.com/products");
        const jsondata = await serverdata.json();

        // Remove loading text
        div.removeChild(h2);

        // Create table
        let table = document.createElement("table");
        table.border = "1";
        table.style.borderCollapse = "collapse";
        table.style.width = "100%";

        // Create Header Row
        let headerRow = document.createElement("tr");

        let headers = [
            "ID",
            "Title",
            "Price",
            "Category",
            "Image",
            "Action"
        ];

        headers.forEach(header => {
            let th = document.createElement("th");
            th.textContent = header;
            th.style.padding = "10px";
            th.style.backgroundColor = "gray";
            th.style.color = "white";
            headerRow.appendChild(th);
        });

        table.appendChild(headerRow);

        // Create rows
        jsondata.forEach(product => {

            let row = document.createElement("tr");

            // ID
            let id = document.createElement("td");
            id.textContent = product.id;

            // Title
            let title = document.createElement("td");
            title.textContent = product.title;

            // Price
            let price = document.createElement("td");
            price.textContent = product.price;

            // Category
            let category = document.createElement("td");
            category.textContent = product.category;

            // Image
            let image = document.createElement("td");
            let img = document.createElement("img");
            img.src = product.image;
            img.width = 80;
            image.appendChild(img);

            // Add to Cart Button
            let action = document.createElement("td");

            let cartBtn = document.createElement("button");
            cartBtn.textContent = "Add to Cart";
            cartBtn.style.padding = "8px 15px";
            cartBtn.style.cursor = "pointer";

            cartBtn.addEventListener("click", () => {

                cart.push(product);

                console.log("Cart:", cart);

                alert(`${product.title} added to cart!`);

            });

            action.appendChild(cartBtn);

            // Append all columns
            row.appendChild(id);
            row.appendChild(title);
            row.appendChild(price);
            row.appendChild(category);
            row.appendChild(image);
            row.appendChild(action);

            table.appendChild(row);
        });

        div.appendChild(table);

    } catch (e) {
        console.log("Error:", e);
    }
}

button.addEventListener("click", display);