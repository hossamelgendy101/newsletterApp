const express = require("express");
const bodyParser = require("body-parser");
const https = require("https");

const app = express();

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", function(req, res) {
  res.sendFile(__dirname + "/signup.html");
});

app.post("/", function(req, res) {

  const fName = req.body.firstName;
  const lName = req.body.lastName;
  const email = req.body.email;

  const data = {
    members: [
      {
        email_address: email,
        status: "subscribed",
        merge_fields: {
          FNAME: fName,
          LNAME: lName
        }
      }
    ]
  };

  const jsonData = JSON.stringify(data);

  const url = `https://us1.api.mailchimp.com/3.0/lists/${process.env.MC_LIST_ID}`;

  const options = {
    method: "POST",
    auth: "hossam1:" + process.env.MC_API_KEY
  };

  const mailchimpRequest = https.request(url, options, function(response) {

    response.on("data", function(data) {

      if (response.statusCode === 200) {
        res.sendFile(__dirname + "/success.html");
      } else {
        res.sendFile(__dirname + "/failure.html");
      }

    });

  });

  mailchimpRequest.write(jsonData);
  mailchimpRequest.end();
});


app.post("/failure.html", function(req, res) {
  res.redirect("/");
});


app.listen(process.env.PORT || 3000, function() {
  console.log("Server is running.");
});
