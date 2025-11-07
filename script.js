document.addEventListener('DOMContentLoaded', () => {

    // ===================================================================
    // ¡EDITA TUS PRODUCTOS AQUÍ!
    // Simplemente añade o modifica los objetos en este array.
    //
    // Formato de cada producto:
    // { 
    //   id: número único, 
    //   name: "Nombre del Producto", 
    //   price: precio (sin comillas), 
    //   image: "URL o ruta de la imagen" 
    // }
    //
    // Puedes usar URLs de internet o imágenes locales. Si usas imágenes
    // locales, crea una carpeta "images" y pon la ruta, por ejemplo: "images/mi-producto.jpg"
    // ===================================================================
    const products = [
        { id: 1, name: 'Puma', price: 19999.99, image: 'https://creativepark.canon/images/contents/CNT-0024581/CNT-0024581_detail-01_m@2x.jpg' },
        { id: 2, name: 'Castor', price: 15999.99, image: 'https://creativepark.canon/images/contents/CNT-0030741/CNT-0030741_detail-01_m@2x.jpg' },
        { id: 3, name: 'Tapir', price: 18599.99, image: 'https://creativepark.canon/images/contents/CNT-0030743/CNT-0030743_detail-01_m@2x.jpg' },
        { id: 4, name: 'Panda Rojo', price: 38599.99, image: 'https://creativepark.canon/images/contents/CNT-0030737/CNT-0030737_detail-01_m@2x.jpg' },
        { id: 5, name: 'Tigre', price: 18999.99, image: 'https://creativepark.canon/images/contents/CNT-0030751/CNT-0030751_detail-01_m@2x.jpg' },
        { id: 6, name: 'Oso Panda', price: 50599.99, image: 'https://creativepark.canon/images/contents/CNT-0024565/CNT-0024565_detail-01_m@2x.jpg' },
        { id: 7, name: 'Camello', price: 42999.99, image: 'https://creativepark.canon/images/contents/CNT-0024569/CNT-0024569_detail-01_m@2x.jpg' },
        { id: 8, name: 'Pavo Real', price: 36999.99, image: 'https://creativepark.canon/images/contents/CNT-0024571/CNT-0024571_detail-01_m@2x.jpg' },
        { id: 9, name: 'Oso Pardo', price: 85999.99, image: 'https://creativepark.canon/images/contents/CNT-0024573/CNT-0024573_detail-01_m@2x.jpg' },
        { id: 10, name: 'Lobo', price: 9999.99, image: 'https://creativepark.canon/images/contents/CNT-0024575/CNT-0024575_detail-01_m@2x.jpg' },
        { id: 11, name: 'Venado', price: 17999.99, image: 'https://creativepark.canon/images/contents/CNT-0024577/CNT-0024577_detail-01_m@2x.jpg' },
        { id: 12, name: 'Águila', price: 24999.99, image: 'https://creativepark.canon/images/contents/CNT-0024579/CNT-0024579_detail-01_m@2x.jpg' },
        { id: 13, name: 'Orangután', price: 35999.99, image: 'https://creativepark.canon/images/contents/CNT-0024567/CNT-0024567_detail-01_m@2x.jpg' },
        { id: 14, name: 'León', price: 43999.99, image: 'https://creativepark.canon/images/contents/CNT-0024583/CNT-0024583_detail-01_m@2x.jpg' },
        { id: 15, name: 'Elefante', price: 18999.99, image: 'https://creativepark.canon/images/contents/CNT-0024587/CNT-0024587_detail-01_m@2x.jpg' },
        { id: 16, name: 'Hipopótamo', price: 65399.99, image: 'https://creativepark.canon/images/contents/CNT-0024589/CNT-0024589_detail-01_m@2x.jpg' },
        { id: 17, name: 'Pingüino', price: 46999.99, image: 'https://creativepark.canon/images/contents/CNT-0024593/CNT-0024593_detail-01_m@2x.jpg' },
        { id: 18, name: 'Cocodrilo', price: 71999.99, image: 'https://creativepark.canon/images/contents/CNT-0024591/CNT-0024591_detail-01_m@2x.jpg' },
        { id: 19, name: 'Foca', price: 48999.99, image: 'https://creativepark.canon/images/contents/CNT-0024601/CNT-0024601_detail-01_m@2x.jpg' },
        { id: 20, name: 'Jirafa', price: 21999.99, image: 'https://creativepark.canon/images/contents/CNT-0024585/CNT-0024585_detail-01_m@2x.jpg' }
    ];
    // --- FIN DE LA SECCIÓN DE EDICIÓN ---


    // --- LÓGICA DEL SLIDESHOW (No necesita cambios) ---
    let slideIndex = 0;
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        function showSlides() {
            slides.forEach(slide => slide.style.display = 'none');
            slideIndex++;
            if (slideIndex > slides.length) { slideIndex = 1; }
            slides[slideIndex - 1].style.display = 'block';
            setTimeout(showSlides, 4000);
        }
        showSlides();
    }

    // --- GENERACIÓN DINÁMICA DE PRODUCTOS (No necesita cambios) ---
    const productGrid = document.getElementById('product-grid');
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.id = product.id;
        card.dataset.name = product.name;
        card.dataset.price = product.price;

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
            </div>
        `;
        productGrid.appendChild(card);
    });

    // --- LÓGICA DE SELECCIÓN DE PRODUCTOS (No necesita cambios) ---
    const selectedProducts = new Set();
    productGrid.addEventListener('click', (event) => {
        const card = event.target.closest('.product-card');
        if (!card) return;

        const productId = card.dataset.id;
        card.classList.toggle('selected');

        if (selectedProducts.has(productId)) {
            selectedProducts.delete(productId);
        } else {
            selectedProducts.add(productId);
        }
    });

    // --- LÓGICA DEL RECIBO (No necesita cambios) ---
    const downloadButton = document.getElementById('download-receipt-btn');
    downloadButton.addEventListener('click', () => {
        if (selectedProducts.size === 0) {
            alert('Por favor, selecciona al menos un producto para generar el recibo.');
            return;
        }

        let receiptContent = `      RECIBO DE COMPRA - ${document.querySelector('.logo-container h1').textContent}\n`;
        receiptContent += "=========================================\n\n";
        receiptContent += "Productos Seleccionados:\n\n";

        let totalPrice = 0;

        selectedProducts.forEach(productId => {
            const product = products.find(p => p.id == productId);
            if (product) {
                receiptContent += `- ${product.name.padEnd(30)} $${product.price.toFixed(2)}\n`;
                totalPrice += product.price;
            }
        });

        receiptContent += "\n=========================================\n";
        receiptContent += `TOTAL DE LA COMPRA: $${totalPrice.toFixed(2)}\n\n`;
        receiptContent += "¡Gracias por su compra!";

        const blob = new Blob([receiptContent], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'recibo-compra.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // --- FOOTER: AÑO DINÁMICO (No necesita cambios) ---
    document.getElementById('year').textContent = new Date().getFullYear();
});