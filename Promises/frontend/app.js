const urls = [
  "http://localhost:5040/api1",
  "http://localhost:5040/api2",
  "http://localhost:5040/api3",
  "http://localhost:5040/api4",
  "http://localhost:5040/api5",
]

 console.time("TOTAL-TIME")

Promise.all(
  urls.map((url) =>
    fetch(url).then((res) => {
      if (!res.ok) {
        throw new Error("API Failed");
      }
      return res.json();
    })
  )
)
  .then((responses) => {
    const sum = responses.reduce((acc, item) => acc + item.data, 0);
    console.log("Sum of API data:", sum);
    console.timeEnd("TOTAL-TIME");
  })
  .catch((error) => {
    console.error("Error fetching APIs:", error.message);
  });







// const fetchWithRetry = async (url, retries = 2) => {
//   try {
//     const res = await fetch(url)
//     if (!res.ok) throw new Error("Failed")
//     return await res.json()
//   } catch (err) {
//     if (retries === 0) {
//       throw err
//     }
//     console.log(`Retrying ${url}`)
//     return fetchWithRetry(url, retries - 1)
//   }
// }






// console.time("TOTAL TIME")

// Promise.allSettled(
//   urls.map((url) => fetchWithRetry(url))
// ).then((results) => {
//   let sum = 0
//   let hasError = false

//   results.forEach((result, index) => {
//     if (result.status === "fulfilled") {
//       sum += result.value.data;
//     } else {
//       hasError = true;
//       console.error(`API failed: ${urls[index]}`);
//     }
//   });

//   if (!hasError) {
//     console.log("Sum of API data:", sum)
//   } else {
//     console.log("Partial failure")
//   }

//   console.timeEnd("TOTAL TIME")
// })
