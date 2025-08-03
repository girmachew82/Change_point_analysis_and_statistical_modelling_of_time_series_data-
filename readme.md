# Change point analysis and statistical modelling of time series data - detecting changes and associating causes on time series data
#### Task 1: Laying the Foundation for Analysis
- Understand the Objective

- Detect and interpret significant structural breaks (change points) in Brent oil prices.

- Link breaks with geopolitical or economic events.

- Quantify how these events impacted oil prices.

- Workflow Steps
    - Step 1: Data Ingestion and Cleaning

    - Load your Excel/CSV data.

    - Ensure Date is converted to datetime format and Price is numeric.

    - Step 2: Exploratory Data Analysis (EDA)

    - Plot raw prices over time.

    - Identify trends, seasonality, and volatility visually.

    - Step 3: Transform Prices to Log Returns

    - log_return[t] = log(price[t]) - log(price[t-1])

    - Helps achieve stationarity and highlights volatility.

    - Step 4: Statistical Tests

    - Use ADF (Augmented Dickey-Fuller) test to assess stationarity.

    - Step 5: Research Event Data

    - Compile CSV with columns: Event, Date, Category (e.g., OPEC, War, Recession), Region, and Description.

    - Step 6: Model Development

    - Use Bayesian Change Point Detection with PyMC3.

    - Interpret posterior distribution of change points.

    - Step 7: Hypothesis Generation

    - Compare identified change points with event dataset.

    - Formulate cause-effect hypotheses.

    - Step 8: Result Interpretation and Visualization

    - Plot mean before and after change points.

    - Highlight event-associated change periods.

    - Step 9: Build Interactive Dashboard

    - Serve insights via a Flask-React dashboard.
#### Task 2
#### Task 3