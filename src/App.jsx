import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);
  useEffect(() => {
    getPics();
  }, [index]);
  async function getPics() {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=36`,
    );
    setData(response.data);
  }
  function prev() {
    setIndex(index >= 2 ? index - 1 : 1);
  }
  function next() {
    setIndex(index + 1);
  }
  return (
    <div className="bg-black overflow-auto text-white h-screen w-full p-10">
      <div className="flex flex-wrap gap-5 items-center justify-center">
        {data.length ? (
          data.map(function (item, idx) {
            return (
              <div key={idx}>
                <a href={item.url} target="_blank">
                  <div className="h-40 w-44 overflow-hidden bg-white rounded-xl">
                    <img
                      className="object-cover w-full h-full"
                      src={item.download_url}
                      alt=""
                    />
                  </div>
                </a>
                <h2>{item.author}</h2>
              </div>
            );
          })
        ) : (
          <h2>No image Available</h2>
        )}
      </div>
      <div className="flex justify-center gap-6 items-center p-4">
        <button
          onClick={() => prev()}
          className="bg-amber-400 text-black text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold"
        >
          Previous
        </button>
        <button
          onClick={() => next()}
          className="bg-amber-400 text-black text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
