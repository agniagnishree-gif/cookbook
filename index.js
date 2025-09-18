
const recipes=[
    {

        title: "Hyderabadi Biryani",
        content: "Aromatic basmati rice with marinated meat cooked in traditional dum style.",
        price: 100,
    },
    {
        title: "Rajma Chawal",
        content: "Red kidney beans in spicy tomato gravy served with steamed rice.",
        price: null
    },
    {
        title: "Paneer Butter Masala",
        content: "Soft paneer cubes in a buttery tomato cream gravy.",
        price: 50
    },
    {   
    title: "masala dosa",
        content: "crispy rice crepe filled with spiced potato mixture,served with chutney and sambar",
        price: null
    },
    {    
        title: "chicken tikka masala",
            content: "tender chicken pieces grilled in a spiced tomato cream sauce",
            price: 250
    },
    {   
        title: "palak paneer",
            content: "paneer cubes cooked in smooth spinach gravy with mild spices",
            price: null
    },
    {   
            title: "gulab jamun",
                content: "soft fried milk solid dumplings soaked in cardamom flavored sugar syrup",
                price: 450
    },
];

function displayRecipes(list) {
    const section = document.getElementById('recipesSection');
    section.innerHTML = '';
    list.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <h3>${recipe.title}</h3>
            <p>${recipe.content}</p>
            ${recipe.price ? `<p class="price-tag">Price: ₹${recipe.price}</p><button class="payment-button" onclick="fakePayment('${recipe.title}')">Buy Now</button>` : '<p><em>Free Recipe</em></p>'}
        `;
        section.appendChild(card);
    });
}

function searchRecipes() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = recipes.filter(r => r.title.toLowerCase().includes(query));
    displayRecipes(filtered);
}

document.getElementById('recipeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('recipeTitle').value.trim();
    const content = document.getElementById('recipeContent').value.trim();
    const price = document.getElementById('recipePrice').value.trim();

    if (title && content) {
        recipes.push({
            title,
            content,
            price: price ? parseFloat(price) : null
        });
        displayRecipes(recipes);
        this.reset();
    }
});

function submitComment() {
    const commentBox = document.getElementById('commentBox');
    const comment = commentBox.value.trim();
    if (!comment) return;

    const commentDiv = document.createElement('div');
    commentDiv.textContent = comment;
    document.getElementById('commentsSection').appendChild(commentDiv);
    commentBox.value = '';
}

function fakePayment(recipeTitle) {
    alert(`This is a college project. Payment for "${recipeTitle}" is not implemented.`);
}

// Display recipes initially
displayRecipes(recipes);
