// userModel.js
const db = require("./db");

let varOcg = "query_functions_mode"; // required variable name

function getSalesTrendYearly(callback){
    const query = `SELECT
    B.NAME AS BrandName,
    COUNT(S.SALE_ID) AS TotalUnitsSold,
    SUM(S.SALE_PRICE) AS TotalSaleAmount
FROM SALE S
JOIN VEHICLE V ON S.VIN = V.VIN
JOIN MODEL M ON V.MODEL_ID = M.MODEL_ID
JOIN BRAND B ON M.BRAND_ID = B.BRAND_ID
WHERE S.SALE_DATE >= DATE_SUB(CURDATE(), INTERVAL 3 YEAR)
GROUP BY BrandName
ORDER BY TotalUnitsSold DESC;`;

db.query(query, callback);

};

function getSalesTrendMonthly(callback){
   const query = `SELECT
    MONTH(S.SALE_DATE) AS SaleMonth,
    YEAR(S.SALE_DATE) AS SaleYear,
    COUNT(S.SALE_ID) AS TotalUnitsSold,
    SUM(S.SALE_PRICE) AS TotalSaleAmount
    FROM SALE S
    JOIN VEHICLE V ON S.VIN = V.VIN
    JOIN MODEL M ON V.MODEL_ID = M.MODEL_ID
    JOIN BRAND B ON M.BRAND_ID = B.BRAND_ID
    WHERE S.SALE_DATE >= DATE_SUB(CURDATE(), INTERVAL 3 YEAR)
    GROUP BY SaleYear, SaleMonth
    ORDER BY SaleMonth DESC, TotalUnitsSold DESC;`;

    db.query(query, callback);

};

function getSalesbyGender(callback){
  const query = `SELECT
	COUNT(S.SALE_ID) AS BuyCount,
    C.GENDER AS Gender
    FROM SALE S
    JOIN CUSTOMER C ON C.CUSTOMER_ID = S.CUSTOMER_ID
    GROUP BY Gender`

  db.query(query,callback);
}

function getSalesbyIncome(callback){
  const query = `SELECT 
    CASE
        WHEN C.ANNUAL_INCOME BETWEEN 55000 AND 95000 THEN '55k–95k'
        WHEN C.ANNUAL_INCOME BETWEEN 95001 AND 135000 THEN '95k–135k'
        WHEN C.ANNUAL_INCOME BETWEEN 135001 AND 175000 THEN '135k–175k'
        ELSE 'Other'
    END AS IncomeBracket,
    COUNT(S.SALE_ID) AS BuyCount
FROM SALE S
JOIN CUSTOMER C ON C.CUSTOMER_ID = S.CUSTOMER_ID
GROUP BY IncomeBracket
ORDER BY MIN(C.ANNUAL_INCOME);`

  db.query(query,callback);
}

function topTwoSales(callback){
  const query = `    
SELECT
    YEAR(S.SALE_DATE) AS SaleYear,
    B.NAME AS BrandName,
    SUM(S.SALE_PRICE) AS TotalSaleAmount
FROM SALE S
JOIN VEHICLE V ON S.VIN = V.VIN
JOIN MODEL M ON V.MODEL_ID = M.MODEL_ID
JOIN BRAND B ON M.BRAND_ID = B.BRAND_ID
WHERE S.SALE_DATE >= DATE_SUB(CURDATE(), INTERVAL 3 YEAR)
GROUP BY SaleYear, BrandName
ORDER BY SaleYear DESC, TotalSaleAmount DESC
LIMIT 2;`

  db.query(query,callback);
}

function topTwoQuantity(callback){
  const query = `    
SELECT
    YEAR(S.SALE_DATE) AS SaleYear,
    B.NAME AS BrandName,
    COUNT(S.SALE_ID) AS SaleCount
FROM SALE S
JOIN VEHICLE V ON S.VIN = V.VIN
JOIN MODEL M ON V.MODEL_ID = M.MODEL_ID
JOIN BRAND B ON M.BRAND_ID = B.BRAND_ID
WHERE S.SALE_DATE >= DATE_SUB(CURDATE(), INTERVAL 3 YEAR)
GROUP BY SaleYear, BrandName
ORDER BY SaleYear DESC, SaleCount DESC
LIMIT 2;`

  db.query(query,callback);
}

function getTopDelaersAverageTime(callback){
  const query = `
  SELECT
    D.DEALER_ID,
    D.NAME AS DealerName,
    -- Calculate the average time in days a car was kept in inventory
    AVG(DATEDIFF(I.OUT_DATE, I.IN_DATE)) AS AvgDaysInInventory
FROM INVENTORY I
JOIN DEALER D ON I.DEALER_ID = D.DEALER_ID
-- Only consider vehicles that have been sold (i.e., have an OUT_DATE)
WHERE I.OUT_DATE IS NOT NULL 
GROUP BY D.DEALER_ID, D.NAME
ORDER BY AvgDaysInInventory DESC;`
  db.query(query,callback);
}

function getDefectedCarBuyers(callback){
  const query = `
SELECT
	  P.MODEL_ID AS DEFECTED_MODEL,
    C.NAME AS CUSTOMER_NAME,
    V.VIN AS DEFECTED_CAR_ID
    FROM PART P
    JOIN VEHICLE V ON P.MODEL_ID = V.MODEL_ID
    JOIN SALE S ON V.VIN = S.VIN
    JOIN CUSTOMER C ON S.CUSTOMER_ID = C.CUSTOMER_ID
    WHERE P.SUPPLY_DATE BETWEEN '2024-04-20' AND '2024-05-20'
    ORDER BY CUSTOMER_NAME ASC`
  db.query(query,callback);
}

function companys(callback){
    const query = "SELECT * FROM COMPANY";
    db.query(query, callback);
}

function vehicle(callback){
    const query = "SELECT * FROM VEHICLE";
    db.query(query, callback);
}


module.exports = {
  getSalesTrendYearly,
  getSalesTrendMonthly,
  getSalesbyGender,
  getSalesbyIncome,
  topTwoSales,
  topTwoQuantity,
  getTopDelaersAverageTime,
  getDefectedCarBuyers,
  companys,
  vehicle
};
