import React, { useState } from "react";

export default function App() {
  const shoes = [
    {
      id: 1,
      name: "Nike Air Max",
      price: 1999,
      sizes: [7, 8, 9, 10],
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      alt: "Not Found",
    },
    {
      id: 2,
      name: "Adidas Ultraboost",
      price: 2499,
      sizes: [6, 7, 8, 9],
      image:
        "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
      alt: "Not Found",
    },
    {
      id: 3,
      name: "Puma Sport X",
      price: 1799,
      sizes: [7, 8, 9],
      image:
        "https://th.bing.com/th/id/OIP.8UwLMAyT1lVs5F9Y2HxfHAHaI4?w=132&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      alt: "Not Found",
    },
    {
      id: 4,
      name: "Reebok Classic",
      price: 1599,
      sizes: [6, 7, 8, 10],
      image:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a",
      alt: "Not Found",
    },
    {
      id: 5,
      name: "Asics Runner Pro",
      price: 2999,
      sizes: [8, 9, 10, 11],
      image:
        "https://images.unsplash.com/photo-1560769629-975ec94e6a86",
      alt: "Not Found",
    },
  ];

  const [image, setImage] = useState(shoes[0]);
  const [product, setProduct] = useState(0);

  const totalPrice = product * image.price;

  function addItem() {
    setProduct((prev) => prev + 1);
  }

  function purchaseItem() {
    if (product === 0) return;
    alert(
      `Product Purchased\nSingle Price: ₹${image.price}\nQuantity: ${product}\nTotal: ₹${totalPrice}`
    );
  }

  return (
    <div
      style={{
        background: "linear-gradient(135deg,skyblue,blue)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          background: "white",
          borderRadius: "20px",
          boxShadow: "0px 5px 20px rgba(0,0,0,0.3)",
          padding: "20px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div
            style={{
              flex: "1 1 300px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src={image.image}
              alt={image.alt}
              style={{
                width: "100%",
                maxWidth: "350px",
                height: "auto",
                objectFit: "cover",
                borderRadius: "10px",
                boxShadow: "0px 5px 15px rgba(0,0,0,0.3)",
              }}
            />
          </div>

          <div
            style={{
              flex: "1 1 300px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(18px,2vw,24px)",
                margin: 0,
              }}
            >
              {image.name}
            </h2>

            <p
              style={{
                fontSize: "clamp(16px,2vw,20px)",
                fontWeight: "bold",
                color: "green",
                margin: 0,
              }}
            >
              ₹{image.price}
            </p>

            <p
              style={{
                fontSize: "clamp(14px,2vw,18px)",
                margin: 0,
              }}
            >
              Sizes: {image.sizes.join(", ")}
            </p>

            <p
              style={{
                fontSize: "clamp(14px,2vw,18px)",
                margin: 0,
              }}
            >
              Quantity: {product}
            </p>

            <p
              style={{
                fontSize: "clamp(14px,2vw,18px)",
                fontWeight: "bold",
                margin: 0,
              }}
            >
              Total: ₹{totalPrice}
            </p>

            <button
              onClick={addItem}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "10px",
                border: "none",
                background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Add Item
            </button>

            <button
              onClick={purchaseItem}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "10px",
                border: "none",
                background: "linear-gradient(90deg, purple, red)",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Purchase Item
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "10px",
            overflowX: "auto",
            paddingBottom: "10px",
          }}
        >
          {shoes.map((item) => (
            <img
              key={item.id}
              src={item.image}
              alt={item.alt}
              onClick={() => {
                setImage(item);
                setProduct(0);
              }}
              style={{
                width: "70px",
                height: "70px",
                objectFit: "cover",
                borderRadius: "8px",
                cursor: "pointer",
                border:
                  image.id === item.id
                    ? "3px solid black"
                    : "2px solid lightgray",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}