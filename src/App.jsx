import { useEffect, useState } from "react";
import "./App.css";
import { Card } from "./components/Card";
import { List } from "react-virtualized";
import { AutoSizer } from "react-virtualized-auto-sizer";

const DATA_URL = `${import.meta.env.BASE_URL}products.json`;
function App() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch(DATA_URL, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.log(error);
        }
      });
    return () => controller.abort();
  }, []);
  console.log(products.length);
  return (
    <AutoSizer
      renderProp={({ height, width }) =>
        height && width ? (
          <List
            height={height}
            width={width}
            rowCount={products.length}
            rowHeight={160}
            rowRenderer={({ index, key, style }) => (
              <Card key={key} style={style} {...products[index]} />
            )}
            overscanRowCount={3}
          />
        ) : null
      }
    />
  );
}

export default App;
