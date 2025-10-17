import React from "react";
import DynamicTexts from "../molecules/DynamicTexts";
import Image from "../atoms/Image";
import CardsDisplay from "../organims/CardsDisplay";

function Section({ content = [], className = "p-4" }) {
  return (
    <div className={className}>
      {content.map((item) => {
        if (item.type === "text") {
          return <DynamicTexts key={item.id} Texts={item.text} />;
        }

        if (item.type === "image") {
            return <img src={item.src} alt={item.alt} className={item.className} />;
        }
        
        if(item.type === "cards"){
            return (
                <CardsDisplay content={item.cards} />
            );
        }

        return null;
      })}
    </div>
  );
}

export default Section;