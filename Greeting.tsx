// Import React
import React from "react";

// 1️⃣ Define an interface for the component props
// This tells TypeScript what data this component expects
interface GreetingProps {
  name: string;
}

// 2️⃣ Type the functional component using the props interface
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

// 3️⃣ Export the component
export default Greeting;
