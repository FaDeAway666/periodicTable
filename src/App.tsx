import { useState } from "react";
import dataJson from "./PeriodicTableJSON.json";
import { formatCategory, formatData } from "./formatData";
import "./App.css";

const formatedData = formatData(dataJson.elements);
const eleWidth = 80;

function App() {
  const [data] = useState<Record<string, any[]>>(formatedData);
  console.log(data);
  return (
    <div>
      <h1 className="title">元素周期表</h1>
      <div>
        {Object.keys(data).map((key) => (
          <div
            className={`row ${Number(key) === 9 && "row-mt"} ${
              Number(key) >= 9 && "row-ml"
            }`}
            key={key}
          >
            {data[key].map((item, index) => (
              <div
                className="col"
                style={{
                  marginLeft:
                    index > 0
                      ? (data[key][index].xpos -
                          data[key][index - 1].xpos -
                          1) *
                        eleWidth
                      : 0,
                }}
                key={item.number}
              >
                <div className={`element ${formatCategory(item.category)}`}>
                  <span className="number">{item.number}</span>
                  <div className="symbol">{item.symbol}</div>
                  <div className="name">{item.name}</div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
