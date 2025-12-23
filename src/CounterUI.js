import React from "react";
import { useSelector } from "react-redux";

export const CounterUI = () => {
  const value = useSelector((state) => state.counter.value);

  const objectVal = useSelector((state) => state.counter.objectVal);

  console.log("value, objectVal==>", value, objectVal);
  return <div>CounterUI</div>;
};
