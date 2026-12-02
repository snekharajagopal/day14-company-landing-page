const postsContainer = document.getElementById("postsContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const errorMessage = document.getElementById("errorMessage");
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

    const posts = await response.json();

    postsContainer.innerHTML = "";

    posts.forEach(function (post) {
      postsContainer.innerHTML += `
        <div class="col">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title">${post.title}</h5>
              <p class="card-text">${post.body}</p>
            </div>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.log(error);

    errorMessage.classList.remove("d-none");
  } finally {
    loadingSpinner.classList.add("d-none");
  }
}

loadPosts();
