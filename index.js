const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/sr", (req, res) => {
	let url = "mongodb+srv://kamaleshlenka12_db_user:aKYR2LvzTZqnTxHl@cluster0.dzc3wew.mongodb.net/?appName=Cluster0";
	let con = new MongoClient(url);

	con.connect()
	.then(() => {
		let db = con.db("kc29june26");
		let coll = db.collection("reviews");

		let doc = {
			"food": req.body.food,
			"rating": req.body.rating,
			"review": req.body.review
		};

		return coll.insertOne(doc);
	})
	.then(response => {
		res.send(response);
		con.close();
	})
	.catch(error => {
		res.send(error);
	});
});

app.get("/gr", (req, res) => {
	let url = "mongodb://0.0.0.0:27017";
	let con = new MongoClient(url);

	con.connect()
	.then(() => {
		let db = con.db("kc29june26");
		let coll = db.collection("reviews");

		return coll.find().toArray();
	})
	.then(response => {
		res.send(response);
		con.close();
	})
	.catch(error => {
		res.send(error);
	});
});

app.listen(9000, () => {
	console.log("ready @ 9000");
});