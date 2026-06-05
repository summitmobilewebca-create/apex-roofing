import Image from "next/image";
import Hero from "./Presets/Hero/Hero";

export default function Home() {
  return (
    <>
      <Hero 
      title="Need a Roof Repair or Replacement in Calagary? Get a Fast Mobile Estimate." 
      subtitle="Don't let a small leak turn into an expensive disaster. Our local crews dispatch fast to protect your home with durable, weather-ready roofing solutions." 
      backgroundImage="/nothing"></Hero>
    </>
  );
}
