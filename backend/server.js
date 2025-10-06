// server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const userModel = require("./userModel");

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

app.get("/sales/trend/yearly", (req, res) => {
  userModel.getSalesTrendYearly((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.get("/sales/trend/monthly", (req, res) => {
  userModel.getSalesTrendMonthly((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.get("/sales/gender" , (req,res) => {
  userModel.getSalesbyGender((err, result) => {
    if(err) return res.status(500).json({error : err});
    res.json(result);
  });
}); 

app.get("/sales/income" , (req,res) => {
  userModel.getSalesbyIncome((err, result) => {
    if(err) return res.status(500).json({error : err});
    res.json(result);
  });
}); 

app.get("/sales/topTwo" , (req,res) => {
  userModel.topTwoSales((err, result) => {
    if(err) return res.status(500).json({error : err});
    res.json(result);
  });
});

app.get("/sales/topTwoQuantity" , (req,res) => {
  userModel.topTwoQuantity((err, result) => {
    if(err) return res.status(500).json({error : err});
    res.json(result);
  });
});

app.get("/topDealersAvgTime" , (req,res) => {
  userModel.getTopDelaersAverageTime((err, result) => {
    if(err) return res.status(500).json({error : err});
    res.json(result);
  });
});

app.get("/defectedCarBuyers" , (req,res) => {
  userModel.getDefectedCarBuyers((err, result) => {
    if(err) return res.status(500).json({error : err});
    res.json(result);
  }); 
});

app.get("/companys" , (req,res) => {
  userModel.companys((err, result) => {
    if(err) return res.status(500).json({error : err});
    res.json(result);
  });
});

app.get("/vehicle" , (req,res) => {
  userModel.vehicle((err, result) => {
    if(err) return res.status(500).json({error : err});
    res.json(result);
  });
});


app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
