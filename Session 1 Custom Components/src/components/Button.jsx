import React from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export default function Button(
  { children, msg = "Hello Word", variance = "default", className, ...props }
) {
  const variations = {
    default: "bg-red-500 py-[.3rem] px-[.4rem] cursor-pointer",
    create: "bg-green-500 py-[.3rem] px-[.4rem] cursor-pointer",
  };

  return (
    <button
      onClick={() => alert(msg)}
      className={twMerge(variations[variance], className)}
    >
      {children || "Button"}
    </button>
  );

  //   object.key
  // variations.default

  // object['default']
  // variations['default']
}
