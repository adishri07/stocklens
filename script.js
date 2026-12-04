// StockLens - JavaScript used by all pages

// Function 1: dark mode on / off
function toggleDark() {
  document.body.classList.toggle("dark");
  var button = document.getElementById("darkBtn");
  if (document.body.classList.contains("dark")) {
    button.innerHTML = "Light mode";
  } else {
    button.innerHTML = "Dark mode";
  }
}

// Function 2: show or hide the output of a SQL query
function toggleOutput(id) {
  var box = document.getElementById(id);
  if (box.style.display == "block") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}

// Function 3: search the daily_prices table by text and by sector
function searchTable() {
  var text = document.getElementById("search").value.toUpperCase();
  var sector = document.getElementById("sector").value;
  var rows = document.getElementById("priceBody").getElementsByTagName("tr");
  var shown = 0;
  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toUpperCase();
    var rowSector = rows[i].getElementsByTagName("td")[2].textContent;
    if (rowText.indexOf(text) > -1 && (sector == "" || rowSector == sector)) {
      rows[i].style.display = "";
      shown = shown + 1;
    } else {
      rows[i].style.display = "none";
    }
  }
  document.getElementById("rowCount").innerHTML = "Showing " + shown + " of " + rows.length + " rows";
}

// Function 4: colour the return column green (price went up) or red (price went down)
function colourReturns() {
  var body = document.getElementById("priceBody");
  if (body == null) {
    return; // this page has no price table
  }
  var rows = body.getElementsByTagName("tr");
  for (var i = 0; i < rows.length; i++) {
    var cell = rows[i].getElementsByTagName("td")[8];
    if (Number(cell.textContent) < 0) {
      cell.className = "down";
    } else {
      cell.className = "up";
    }
  }
  searchTable();
}

colourReturns();
