

document.querySelectorAll(".slider-wrapper").forEach(wrapper => {

  
  const leftBtn = wrapper.querySelector(".slide-btn.left");
  const rightBtn = wrapper.querySelector(".slide-btn.right");
  const slider = wrapper.querySelector(".slider");

  // Scroll LEFT
  leftBtn.addEventListener("click", () => {
    slider.scrollBy({ left: -700, behavior: "smooth" });
  });

  // Scroll RIGHT
  rightBtn.addEventListener("click", () => {
    slider.scrollBy({ left: 700, behavior: "smooth" });
  });

});



async function loadBooks(sectionClass, query) {
  try {

    
    const res = await fetch(`https://openlibrary.org/search.json?q=${query}&limit=12`);

    
    const data = await res.json();

    
    const slider = document.querySelector(`.${sectionClass} .slider`);
    slider.innerHTML = "";

    
    data.docs.forEach((book, index) => {

      
      const cover = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : "https://via.placeholder.com/150";

      
      const author = book.author_name
        ? book.author_name.join(", ")
        : "Unknown Author";

     
      const statusList = ["Read", "Borrow", "Preview Only", "Checked Out", "Audiobook"];
      const currentStatus = statusList[index % statusList.length];

      let statusClass = "";

      
      switch (currentStatus) {
        case "Read":
          statusClass = "status-read";
          break;

        case "Borrow":
          statusClass = "status-borrow";
          break;

        case "Preview Only":
          statusClass = "status-preview";
          break;

        case "Checked Out":
          statusClass = "status-checked-out";
          break;

        case "Audiobook":
          statusClass = "status-audiobook";
          break;
      }

      
      const bookHTML = `
        <div class="book-card">
          <img src="${cover}" alt="${book.title}">
          <div class="book-title" title="${book.title}">${book.title}</div>
          <div class="book-author" title="${author}">${author}</div>
          <a href="https://openlibrary.org${book.key}" 
             target="_blank" 
             class="status-button ${statusClass}">
             ${currentStatus}
          </a>
        </div>
      `;

      // Add card into slider
      slider.innerHTML += bookHTML;

    });

  } catch (err) {
    console.error("Error loading books:", err);
  }
}




loadBooks("trending", "bestseller");
loadBooks("classic", "classic");
loadBooks("romance", "romance");
loadBooks("kids", "kids");




const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", () => {

  const query = document.getElementById("search-input").value.trim();

  
  if (query) {
    window.open(`https://openlibrary.org/search?q=${query}`, "_blank");
  }

});



function renderBarChart(canvasId, chartData, color) {

  const ctx = document.getElementById(canvasId).getContext("2d");

  new Chart(ctx, {

    type: "bar",

    data: {
      labels: Array(28).fill(""),
      datasets: [{
        data: chartData,
        backgroundColor: color,
        borderRadius: 2
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: { display: false },
        tooltip: { enabled: false }
      },

      scales: {
        x: {
          display: false
        },
        y: {
          display: false
        }
      }
    }

  });

}



const mockData = Array.from({ length: 28 }, () =>
  Math.floor(Math.random() * 100)
);

const borrowedData = Array.from({ length: 28 }, () =>
  Math.floor(Math.random() * 50)
);



renderBarChart("visitorsChart", mockData, "#e74c3c");
renderBarChart("membersChart", mockData, "#2ecc71");
renderBarChart("editsChart", mockData, "#3498db");
renderBarChart("listsChart", mockData, "#f39c12");
renderBarChart("borrowedChart", borrowedData, "#2ecc71");
