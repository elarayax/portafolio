import React from "react";
import DynamicTexts from "../molecules/DynamicTexts";
import Image from "../atoms/Image";

function CardsDisplay({ content = [], className = "p-4" }) {
  return (
    <div className={className}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {content.map((item, index) => (
          <div key={index} className="border p-4 rounded-lg shadow-md">
            {item.card.map((element) => {
              if (element.type === "text") {
                return (
                  <DynamicTexts
                    Texts={[element]}
                  />
                );
              }
              if (element.type === "image") {
                return (
                  <img
                    src={element.src}
                    alt={element.alt}
                    className={element.className}
                  />
                );
              }
              return null;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardsDisplay;