import React from "react";
import Type1 from "./Layout/Type1";
import Type2 from "./Layout/Type2";
import Type3 from "./Layout/Type3";

const LayoutRouter = (props) => {
  const { type } = props;

  switch (type) {
    case "Type1":
      return <Type1 {...props} />;

    case "Type2":
      return <Type2 {...props} />;

    case "Type3":
      return <Type3 {...props} />;

    default:
      return <Type1 {...props} />;
  }
};

export default LayoutRouter;