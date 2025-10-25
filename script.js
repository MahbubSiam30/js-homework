const parent = document.getElementById("parent");
const postFragment = document.createDocumentFragment();

async function getUserData() {
  try {
    const allPostRes = await fetch(
      "https://jsonplaceholder.typicode.com/photos"
    );
    const allPost = await allPostRes.json();

    allPost?.map((photo, idx) => {
      let div = document.createElement("div");
      div.className = "single-comment";

      div.innerHTML = `
      <span> ${photo?.albumId} </span>
      <h4> photo id ${photo?.id} </h4>
       <p> post content : ${photo?.title} </p>
        <h3> url : ${photo?.url} </h3>
        <h3> Thumbnail Url : ${photo?.thumbnailUrl} </h3>
      `;
      postFragment.append(div);
    });
    parent.appendChild(postFragment)
  } catch (err) {
    console.error("Error:", err);
  } finally {
    console.log("data fetching done");
  }
}

getUserData();

























