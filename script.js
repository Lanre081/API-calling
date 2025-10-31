// 1️⃣ Function to fetch, process, and display users
function fetchUsersAndSummarize() {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status} (${response.statusText})`);
      }
      return response.json();
    })
    .then((users) => {
      console.log("Data fetched successfully!");

      // Filter: users that their city starts with 'G'
      const filteredUsers = users.filter((user) => user.address.city.startsWith('G'));

      // Map: transform data into smaller objects
      const summarizedUsers = filteredUsers.map((user) => ({
        id: user.id,
        name: user.name,
        companyName: user.company.name,
        city: user.address.city
      }));

      // display sum
      summarizedUsers.forEach((user) => {
        console.log(` ${user.name} (ID: ${user.id}) lives in ${user.city} and works at ${user.companyName}`);
      });

      // Optional: if none found
      if (summarizedUsers.length === 0) {
        console.log(" No users found with city starting with 'G'.");
      }
    })
    .catch((error) => {
      console.error("Error:", error.message);
    })
    .finally(() => {
      console.log("Fetch process completed.");
    });
}

// Call function (Success)
fetchUsersAndSummarize();


//  Test function to demonstrate error handling
function testError() {
  fetch('https://jsonplaceholder.typicode.com/u5ers') //  wrong 
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status} (${response.statusText})`);
      }
      return response.json();
    })
    .then((data) => {
      console.log(" This should not log invalid url:", data);
    })
    .catch((error) => {
      console.error("Caught error (as expected):", error.message);
    })
    .finally(() => {
      console.log("Error test completed.");
    });
}

// Call the failure test function
testError();

 