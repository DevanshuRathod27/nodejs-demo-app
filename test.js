const assert = require("assert");
const http = require("http");
const server = require("./app");

server.listen(0, () => {
  const { port } = server.address();
  http.get(`http://localhost:${port}`, (res) => {
    let data = "";
    res.on("data", (chunk) => (data += chunk));
    res.on("end", () => {
      try {
        assert.strictEqual(res.statusCode, 200);
        assert.match(data, /Hello from Node\.js/);
        console.log("All tests passed!");
        server.close();
        process.exit(0);
      } catch (err) {
        console.error("Test failed:", err);
        server.close();
        process.exit(1);
      }
    });
  });
});