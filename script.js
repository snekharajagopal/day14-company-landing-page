const postsContainer = document.getElementById("postsContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const errorMessage = document.getElementById("errorMessage");
const contactForm = document.getElementById("contactForm");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactPhone = document.getElementById("contactPhone");
const contactService = document.getElementById("contactService");
const contactMessage = document.getElementById("contactMessage");
const formSuccess = document.getElementById("formSuccess");
const searchInput = document.getElementById("searchInput");

let allPosts = [];
function displayPosts(productsToDisplay) {
  postsContainer.innerHTML = "";
  if (productsToDisplay.length === 0) {
    postsContainer.innerHTML = `
    <div class="col-12 d-flex justify-content-center">
      <div class="text-center w-100">
        <h5 class="text-muted">No products found</h5>
        <p>Try searching with a different product name.</p>
      </div>
    </div>
  `;
    return;
  }

  productsToDisplay.forEach((product) => {
    const productCard = `
      <div class="col">
        <div class="card product-card h-100">
          <img
            src="${product.thumbnail}"
            class="card-img-top product-image"
            alt="${product.title}"
          />

          <div class="card-body">
            <h5 class="card-title">${product.title}</h5>

            <p class="card-text">
              ${product.description}
            </p>

            <h5 class="text-primary">$${product.price}</h5>

            
          </div>
        </div>
      </div>
    `;

    postsContainer.innerHTML += productCard;
  });
}
async function loadPosts() {
  try {
    loadingSpinner.classList.remove("d-none");

    errorMessage.classList.add("d-none");

    const response = await fetch(
      "https://dummyjson.com/products/category/smartphones?limit=8",
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await response.json();
    allPosts = data.products;

    displayPosts(allPosts);
  } catch (error) {
    console.log(error);

    errorMessage.classList.remove("d-none");
  } finally {
    loadingSpinner.classList.add("d-none");
  }
}
loadPosts();
searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();

  const filteredProducts = allPosts.filter((product) => {
    return (
      product.title.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText)
    );
  });

  displayPosts(filteredProducts);
});
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = contactName.value.trim();
  const email = contactEmail.value.trim();
  const phone = contactPhone.value.trim();
  const service = contactService.value;
  const message = contactMessage.value.trim();

  if (
    name === "" ||
    email === "" ||
    phone === "" ||
    service === "" ||
    message === ""
  ) {
    alert("Please fill in all fields.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  formSuccess.classList.remove("d-none");
  contactForm.reset();
});
