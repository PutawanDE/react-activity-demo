import { useEffect, useState } from "react";

function FetchingComponent() {
  const [data, setData] = useState<string>()

  useEffect(() => {
    const fetch = async () => {
      // simulated delay
      await new Promise((resolve) => setTimeout(resolve, 5000))
      setData("Data is loaded.")
    }

    fetch()
  }, [])

  if(!data) {
    return <p>Loading...</p>
  }

  return <p>{data}</p>
}

export default FetchingComponent