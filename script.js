const img = document.querySelector("img");
const btnRefr = document.querySelector("#refr");
const searchForm = document.querySelector("form");
let searchQuery = "computer";

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(searchForm);
  searchQuery = formData.get("q").trim();
  if (searchQuery === "") {
    return;
  }
  fetcher(searchQuery);
});

btnRefr.addEventListener("click", (e) => fetcher(searchQuery));

async function fetcher(query = "computer") {
  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/translate?api_key=uNsbjk1BBZI9dPStuflFhgV2fP30dwvJ&s=${query}`,
    );
    const gifData = await response.json();
    img.src = gifData.data.images.original.url;
  } catch (error) {
    console.error(error);
  }
}
fetcher();
