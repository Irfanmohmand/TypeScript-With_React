import { useState } from "react";

export interface Person {
  name: string;
  age: number;
  isMarried: boolean;
}

export const Person = (props: Person) => {
  // const [isShowInfo, setShowInfo] = useState<boolean | null | string>('pedro');
  // const [isShowInfo, setShowInfo] = useState<boolean>(false);

  const [personBio, setPersonBio] = useState<string | null>(null);

  // const toggle = () => {
  //   setShowInfo((pre) => !pre);
  // };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPersonBio(e.target.value);
  };

  return (
    <>
      {/* <div>
        {isShowInfo && (
          <>
            <h4> Name: {props.name} </h4>
            <h4> Age: {props.age} </h4>
            <h4> Person is: {props.isMarried ? "married" : "single"} </h4>
          </>
        )}
        <button onClick={toggle}>Show Info</button>
      </div> */}
      <h1>Person Bio</h1>
      {!personBio ? "No Bio Available" : personBio} <br />
      <input onChange={handleChange} />
    </>
  );
};
