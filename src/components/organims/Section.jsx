import React from "react";
import DynamicTexts from "../molecules/DynamicTexts";
import Image from "../atoms/Image";

function Section({ content = [], className = "p-4" }) {
  return (
    <div className={className}>
      {content.map((item) => {
        console.log(item);
        if (item.type === "text") {
          return <DynamicTexts key={item.id} Texts={item.text} />;
        }

        if (item.type === "image") {
            return <img src={item.src} alt={item.alt} className={item.className} />;
        }
        // if (item.type === "button") return <Button key={index} {...item.props} />;

        return null;
      })}
    </div>
  );
}

export default Section;