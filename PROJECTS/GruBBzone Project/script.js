
const vendors = [
        { name: 'Auntie Muni Waakye', rating: 4.8, time: '15-20 mins' },
        { name: 'Jollof Joint', rating: 4.5, time: '20-25 mins' },
        { name: 'Noodles Hub', rating: 4.2, time: '10-15 mins' },
        { name: 'Shawarma Stop', rating: 4.6, time: '25-30 mins' },
        { name: 'Kelewele King', rating: 4.4, time: '12-18 mins' },
        { name: 'Fufu Base', rating: 4.3, time: '30-40 mins' },
        { name: 'Banku Express', rating: 4.1, time: '20-28 mins' }
    ];

const vendorList = document.getElementById('vendorList');
vendors.forEach(vendor => {
    const vendorCard = document.createElement('div');
    vendorCard.className = 'vendor-card';
    vendorCard.innerHTML = `
        <strong>${vendor.name}</strong>
        <div class="rating">⭐️⭐️⭐️⭐️½ (${vendor.rating})</div>
        <div class="time">⏱ ${vendor.time}</div>
        <button class="order-btn" onclick="window.location.href='vendor.html?vendor=${encodeURIComponent(vendor.name)}'">Order Now</button>
    `;
    vendorList.appendChild(vendorCard);
});


const pastries = [
        { name: 'Meat Pie', rating: 4.7, time: '10-15 mins' },
        { name: 'Doughnut Queen', rating: 4.6, time: '12-20 mins' },
        { name: 'Spring Rolls', rating: 4.3, time: '15-18 mins' },
        { name: 'Choco Bites', rating: 4.5, time: '10-14 mins' },
        { name: 'Vanilla Puff', rating: 4.4, time: '13-17 mins' },
        { name: 'Creamy Croissant', rating: 4.2, time: '12-16 mins' },
        { name: 'Banana Loaf Express', rating: 4.1, time: '14-20 mins' }
    ];

const pastryList = document.getElementById('pastryList');
pastries.forEach(pastry => {
    const card = document.createElement('div');
    card.className = 'vendor-card';
    card.innerHTML = `
        <strong>${pastry.name}</strong>
        <div class="rating">⭐️⭐️⭐️⭐️ (${pastry.rating})</div>
        <div class="time">⏱ ${pastry.time}</div>
        <button class="order-btn" onclick="window.location.href='vendor.html?vendor=${encodeURIComponent(pastry.name)}'">Order Now</button>
    `;
    pastryList.appendChild(card);
});
