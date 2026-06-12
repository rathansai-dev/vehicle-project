# 🚗 Vehicle Telemetry Dashboard

A real-time vehicle monitoring dashboard built with *FastAPI* and *Vanilla JavaScript*.



![Dashboard Preview](dashboard-preview.png)



## 📊 Features
- Real-time updates every 3 seconds
- Animated progress bars for all metrics
- Color-coded alerts — red for high temp, orange for low fuel
- REST API backend with FastAPI

## 🖥️ Tech Stack
| Layer | Technology |
|-------|-----------|
| Backend | Python, FastAPI, Uvicorn |
| Frontend | HTML, CSS, Vanilla JavaScript |

## 🚀 Getting Started
```bash
git clone https://github.com/rathansai-dev/vehicle-project.git
cd vehicle-project
python -m venv venv
source venv/Scripts/activate
pip install fastapi uvicorn
uvicorn main:app --reload 


