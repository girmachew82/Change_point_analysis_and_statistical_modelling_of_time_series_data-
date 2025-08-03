from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import os
import numpy as np
import json
#from statsmodels.tsa.arima.model import ARIMA

app = Flask(__name__)
CORS(app)


# Path to the data directory
DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data')

@app.route('/')
def home():
    return "Hello World####"


@app.route('/api/stats')
def get_stats():
    try:
        file_path = os.path.join(DATA_DIR, 'BrentOilPrices.csv')
        df = pd.read_csv(file_path)
        latest = df.tail(1).to_dict(orient='records')[0]
        return jsonify(latest)
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    

@app.route('/api/raw', methods=['GET'])
def get_raw_data():
    df = pd.read_csv('data/BrentOilPrices.csv', parse_dates=['Date'])
    return df.to_json(orient='records', date_format='iso')

@app.route('/api/log_returns', methods=['GET'])
def get_log_returns():
    df = pd.read_csv('data/BrentOilPrices.csv', parse_dates=['Date'])
    df['LogReturn'] = np.log(df['Price'] / df['Price'].shift(1))
    df.dropna(inplace=True)
    return df[['Date', 'LogReturn']].to_json(orient='records', date_format='iso')

def load_data():
    df = pd.read_csv("data/BrentOilPrices.csv") 
    df['Date'] = pd.to_datetime(df['Date'])
    df = df.sort_values(by='Date')
    df = df.dropna(subset=['Price'])  
    df = df.reset_index(drop=True)
    return df

@app.route('/api/change_point', methods=['GET'])
def get_change_point():
    with open('data/change_point.json') as f:
        return jsonify(json.load(f))
    
@app.route('/api/historical')
def historical_data():
    df = load_data()
    return jsonify(df[['Date', 'Price']].to_dict(orient='records'))

@app.route('/api/indicators')
def indicators():
    df = load_data()
    df['LogReturn'] = np.log(df['Price'] / df['Price'].shift(1))
    df['Volatility'] = df['LogReturn'].rolling(window=30).std() * np.sqrt(30)
    df.dropna(inplace=True)
    return jsonify(df[['Date', 'LogReturn', 'Volatility']].to_dict(orient='records'))

# @app.route('/api/forecast')
# def forecast():
#     df = load_data()
#     model = ARIMA(df['Price'], order=(5,1,0))
#     model_fit = model.fit()
#     forecast = model_fit.forecast(steps=30)
#     future_dates = pd.date_range(start=df['Date'].iloc[-1], periods=31, freq='D')[1:]
#     result = [{'Date': str(date.date()), 'Forecast': round(val, 2)} for date, val in zip(future_dates, forecast)]
#     return jsonify(result)


@app.route('/api/events')
def events():
    events_df = pd.read_csv("data/key_events.csv", parse_dates=['Date'])
    events_df['Date'] = pd.to_datetime(events_df['Date'])
    return jsonify(events_df.to_dict(orient='records'))

@app.route('/api/volatility')
def get_volatility():
    df = load_data()
    df['LogReturn'] = (df['Price'] / df['Price'].shift(1)).apply(lambda x: pd.np.log(x))
    latest_vol = df['LogReturn'].rolling(window=30).std().iloc[-1]  # 30-day volatility
    return jsonify({'latestVolatility': latest_vol})

if __name__ == '__main__':
    app.run(debug=True,host='0.0.0.0', port=5000)
