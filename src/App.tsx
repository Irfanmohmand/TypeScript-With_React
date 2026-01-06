import { useState } from "react";
import { Person } from "./Person";

const App = () => {
  // const [isShowInfo, setShowInfo] = useState<boolean | null | string>('pedro');
  const [isShowInfo, setShowInfo] = useState<boolean>(false);
  return (
    <>
      <Person name={"Irfan mohmand"} age={26} isMarried={false} />
      <Person name={"Waheed Ullah"} age={27} isMarried={true} />
    </>
  );
};

export default App;
