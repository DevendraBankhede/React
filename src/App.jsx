// import NetflixSeries  from "./components/NetflixSeries";
// import "./components/Netflix.css";
// import { EventHandling } from "./components/EventHandling";
// import { EventProps } from "./components/EventProps";
// import { EventPropagation } from "./components/EventPropagation";

// import { DerivedState } from "./components/DerivedState";
import { LiftingState } from "./components/LiftStateUp";
// import { State } from "./components/hooks/State";


export const App = () => {
  return (
    <section className="w-full">
      {/* <h1 className="card-heading">List of Best Netfilx Serics</h1> */}
  {/* <NetflixSeries /> */}
  {/* <EventHandling /> */}
  {/* <EventProps/> */}
  {/* <EventPropagation /> */}
    {/* <State /> */}
    {/* <DerivedState/> */}
    <LiftingState/>
  </section>
  );
};

