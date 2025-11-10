const PASSWORD = "123123";
let books = [];
let chart;

function login() {
  const input = document.getElementById("password").value;
  if(input === PASSWORD){
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    loadBooks();
  } else {
    alert("パスワードが違います");
  }
}

function addBook() {
  const title = document.getElementById("bookTitle").value;
  const yl = document.getElementById("bookYL").value;
  const words = parseInt(document.getElementById("bookWords").value);
  const comment = document.getElementById("bookComment").value;
  const date = document.getElementById("bookDate").value;
  const genre = document.getElementById("bookGenre").value;

  if(!title || !yl || !words || !date || !genre) {
    alert("タイトル、YL、語数、読了日、ジャンルは必須です");
    return;
  }

  const book = {title, yl, words, comment, date, genre};
  books.push(book);
  localStorage.setItem("books", JSON.stringify(books));
  renderBooks();
  clearForm();
}

function loadBooks() {
  const data = localStorage.getItem("books");
  if(data) books = JSON.parse(data);
  renderBooks();
}

function renderBooks() {
  const list = document.getElementById("bookList");
  list.innerHTML = "";
  let total = 0;
  let daily = {};
  books.forEach((b, i) => {
    total += b.words;
    daily[b.date] = (daily[b.date] || 0) + b.words;
    const div = document.createElement("div");
    div.className = "book-card " + b.genre;
    div.innerHTML = `<b>${getGenreIcon(b.genre)} ${b.title}</b> (YL: ${b.yl}, ${b.words}語)<br>${b.comment}<br>📅 ${b.date} 
                     <button onclick="deleteBook(${i})">削除</button>`;
    list.appendChild(div);
  });
  document.getElementById("totalWords").textContent = total;
  drawChart(daily);
}

function deleteBook(index){
  books.splice(index,1);
  localStorage.setItem("books", JSON.stringify(books));
  renderBooks();
}

function clearForm() {
  document.getElementById("bookTitle").value = "";
  document.getElementById("bookYL").value = "";
  document.getElementById("bookWords").value = "";
  document.getElementById("bookComment").value = "";
  document.getElementById("bookDate").value = "";
  document.getElementById("bookGenre").value = "";
}

function drawChart(daily){
  const ctx = document.getElementById('wordsChart').getContext('2d');
  const labels = Object.keys(daily).sort();
  const data = labels.map(d => daily[d]);

  if(chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: '読了語数',
        data: data,
        backgroundColor: '#ffb6c1'
      }]
    },
    options: {
      responsive:true,
      plugins: { legend: { display:false } },
      scales: { y:{ beginAtZero:true } }
    }
  });
}

// ジャンルに応じた絵文字
function getGenreIcon(genre){
  switch(genre){
    case 'novel': return '📕';
    case 'history': return '📘';
    case 'science': return '📗';
    case 'picture': return '📙';
    case 'manga': return '📓';
    default: return '📔';
  }
}
