import { useEffect } from "react";

const withLogger = (Wrapped, name = Wrapped.name) => {
  const WithLogger = (props) => {
    useEffect(() => {
      console.log(`[${name}] mounted`, props);
      return () => console.log(`[${name}] unmounted`);
    }, []);
    return <Wrapped {...props} />;
  };
  return WithLogger;
};

export default withLogger;