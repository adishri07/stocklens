# StockLens: How Risky Are India's Biggest Stocks?

StockLens is the website for my Integrated Semester Project (Full Stack Development I, DBMS and EDA) at MIT Vishwaprayag University, Solapur. It presents a MySQL database and an exploratory data analysis of **21 years of daily NSE trading data (2000-2021) for 10 NIFTY 50 stocks**.

**Live website:** https://YOUR-GITHUB-USERNAME.github.io/stocklens/

## Team

| Name | PRN | Programme | Role |
|---|---|---|---|
| Adishri Sujeet Bhattad | SCFU125118 | B.Tech CSE, Semester III | Solo project: database, analysis and website |

## Pages

| Page | What it shows |
|---|---|
| **Home** (`index.html`) | Project title, problem statement, key numbers, how the three courses connect, team |
| **Database** (`database.html`) | ER diagram, relational schema with primary and foreign keys, normalisation, sample data tables, 9 SQL queries with output |
| **Analysis** (`analysis.html`) | Dataset description, data cleaning, 8 charts each with an insight, key findings |
| **About** (`about.html`) | Project overview, objectives, how it was built, phases, contribution, tools, future scope |

## JavaScript features (`script.js`)

1. `toggleDark()`: dark mode on/off
2. `toggleOutput(id)`: show/hide the output of each SQL query
3. `searchTable()`: search the daily_prices table by symbol/date and filter by sector (project data)
4. `colourReturns()`: colours each day's return green (up) or red (down)

## Technology

HTML5, CSS3 (flexbox, media queries), JavaScript. Data from the project's MySQL database and Python (Pandas, Matplotlib, Seaborn) notebook. Hosted on GitHub Pages.

## Screenshots

| Home | Database |
|---|---|
| ![Home page](screenshots/index.jpg) | ![Database page](screenshots/database.jpg) |
| **Analysis** | **About** |
| ![Analysis page](screenshots/analysis.jpg) | ![About page](screenshots/about.jpg) |

## Data source

Rao, R. *NIFTY 50 Stock Market Data (2000-2021)*. Kaggle. https://www.kaggle.com/datasets/rohanrao/nifty50-stock-market-data (originally from NSE India).
