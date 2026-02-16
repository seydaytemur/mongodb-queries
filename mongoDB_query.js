//db.exampleQuery.insert({"name":"Şeyda","surname":"Aytemür"})
//db.exampleQuery.remove({"name":"Şeyda","surname":"Aytemür"})
//db.exampleQuery.find()
//use sample_airbnb
//db.listingsAndReviews.find({"property_type": { $in:["House","Apartment"]},"bedrooms":{$gt:2}}).count()
//db.listingsAndReviews.find({$or:[{"bedrooms":{$gt:2}},{"beds":{$gt:5}}]}).count()
//db.listingsAndReviews.find({"property_type":"House",$or:[{"bedrooms":{$gt:3}},{"beds":{$gt:2}}]}).count()
//db.listingsAndReviews.find({"address.market":"İstanbul","price":{$lte:3000}})
//db.listingsAndReviews.find({"address.location.type":"Point"}).count()
//db.listingsAndReviews.find({"address.location,type":{$exists:false}})
//db.listingsAndReviews.find({"address.street":{$exists:false}}).count()
//db.listingsAndReviews.find({"amenities":["WIFI","TV"]})
//db.listingsAndReviews.find({"amenities":{$size:10}})
 //use sample_airbnb
 //db.listingsAndReviews.find({"address.country":"Turkey"})
 //db.listingsAndReviews.find({"address.location.type":{$exists:true}}).count()
//db.listingsAndReviews.find({"amenities":{$all:["TV","Wifi"]}})
//db.createCollection("MongoArrayQueryExample")
//db.MongoArrayQueryExample.insertMany([
  // { item:"journal", qty: 25, tags:["blank","red"], dim_cm: [14, 21] },
   //{ item:"notebook", qty: 50, tags:["red","blank"], dim_cm: [14, 21] },
   //{ item:"paper", qty: 100, tags:["red","blank", "plain"], dim_cm: [14, 21] },
   //{ item:"planner", qty: 72, tags:["blank","red"], dim_cm: [22.85, 30] },
   //{ item:"postcard", qty: 245, tags:["blue"], dim_cm: [10, 15.25] },
//]);
//db.MongoArrayQueryExample.find({"dim_cm":{$gt:15,$lt:20}})
//db.MongoArrayQueryExample.find({"dim_cm":{$elemMatch:{$gt:22,$lt:30}}}) //iki şartada uyan verileri getirir $elemMatch
//db.MongoArrayQueryExample.find({"dim_cm.1":{$gt:15,$lt:20}}) //.1 demek 1. indisi bu şartı sağlayacak demek 
//db.createCollection("testArrayOfED")
//db.testArrayOfED.insertMany( [
  // { item: "journal", instock: [ { warehouse: "A", qty: 5 }, { warehouse: "C", qty: 15 } ] },
  // { item: "notebook", instock: [ { warehouse: "C", qty: 5 } ] },
  // { item: "paper", instock: [ { warehouse: "A", qty: 60 }, { warehouse: "B", qty: 15 } ] },
  // { item: "planner", instock: [ { warehouse: "A", qty: 40 }, { warehouse: "B", qty: 5 } ] },
  //{ item: "postcard", instock: [ { warehouse: "B", qty: 15 }, { warehouse: "C", qty: 35 } ] }
//]);
//db.testArrayOfED.find({"instock":{"warehouse":"A","qty":5}})
//db.testArrayOfED.find({"instock.qty":5})
//db.testArrayOfED.find({"instock.qty":{$gt:10}})
//db.testArrayOfED.find({"instock.0.qty":5}) //instocktaki 0. indeksteki qty degerini getir dedik.
//db.listingsAndReviews.find({"reviews.0.reviewer_name":"Alex"})
//db.listingsAndReviews.find({"property_type":"House"},{property_type:1})
//db.listingsAndReviews.find({"property_type":"House"},{"listing_url":0,"name":0})
//db.listingsAndReviews.find({"property_type":"House"},{"reviews":{"reviewer_name":1,"comments":1}})
//db.listingsAndReviews.find({"property_type":"House"},{"reviews":{$slice:-1}}) //en sondaki veriyi getirir.
//db.listingsAndReviews.find({"property_type":"House"},{"reviews":{$slice:3}}) //ilk 3 veriyi getirir
//db.listingsAndReviews.find({"address.country":"Turkey"}).count()
//db.listingsAndReviews.updateMany({"address.country":"Turkey"},{$set:{"address.country":"Türkiye"}})
//db.sales.find({})
//db.sales.find({"items":{$elemMatch:{"name":"laptop","price":{$gt:1900}}}})

                                       //AGGREGATE//
                            
//db.market.find({"CITY":"İzmir"})
//db.market.aggregate([{$match:{"CITY":"İstanbul"}},{$group:{_id:"$ITEMNAME",total_alim:{$sum:"$PRICE"}}}])
//db.market.aggregate([{$group:{_id:"$ITEMNAME",total:{$sum:"$PRICE"}}},{$match:{_id:"KAHVE 200 GR"}}])
//db.market.aggregate([{$group:{_id:"$CLIENTCODE",total:{$sum:"LINENETTOTAL"}}},{$sort:{"total":1}},{$limit:10}])

//db.market.aggregate([{$addFields:{price_str:{$toString:"$PRICE"}}}])

//use deneme
//db.aggTest.insertMany([{
//	"_id":1.0,
//	"student":"Maya",
//	"homework":[
//		10.0,
//		5.0,
//		10.0
//	],
//	"quiz":[
//	10.0,
//	8.0
//	],
//	"extraCredit":0.0
//},
//{
//		"_id":2.0,
//		"student":"Ahmet",
//		"homework":[
//			8.0,
//			9.0,
//			7.0
//		],
//		"quiz":[
//			9.0,
//			10.0
//		],
//		"extraCredit":5.0
//	}])

//use deneme
//db.aggTest.aggregate([{$addFields:{avgHomework:{$avg:"$homework"}}}])
//db.getCollection("aggTest").find({})

//db.aggTest.aggregate([{
//$addFields:{
//student_upper:{$toUpper:"$student"},
//totalHomework:{$sum:"$homework"},
//lengHomework:{$size:"$homework"},
//avgHomework:{$avg:"$homework"},
//totalQuiz:{$sum:"$quiz"},
//lenQuiz:{$size:"$quiz"},
//avgQuiz:{$avg:"$quiz"},
//minQuiz:{$min:"$quiz"},
//minHomework:{$min:"$homework"},
//maxhomework:{$max:"$homework"},
//totalHomeworkx2:{$multiply:[{$sum:"$homework"},2]
//}}
//}])

//use market
              ///
//db.market.aggregate([
//  {
// $addFields: {
//YEAR: { $year: "$DATE_" },
//MONTH: { $month: "$DATE_" },
//DAY: { $dayOfMonth: "$DATE_" },
//WEEK: { $week: "$DATE_" },
//name: { $arrayElemAt: [{ $split: ["$CLIENTNAME", " "] }, 0] },
//surname: { $arrayElemAt: [{ $split: ["$CLIENTNAME", " "] }, 1] }
//}},
//{
//$group: {_id: {
//"MONTH": "$MONTH",
//"GENDER": "$GENDER"
//},
//TOTAL_SPEND:{ $sum: "$LINENETTOTAL" }
//}},
//{
//$sort:{"TOTAL_SPEND":-1}
//}
//])

                  /////
                  
//db.market.find({"CITY":"İstanbul","PRICE":{$gt:35}},{"ITEMNAME":1,_id:0})

//use deneme
//db.artists.insertMany([
//  { "_id" : 1, "last_name" : "Bernard", "first_name" : "Emil", "year_born" : 1868, "year_died" : 1941, "nationality" : "France" },
//  { "_id" : 2, "last_name" : "Rippl-Ronai", "first_name" : "Joszef", "year_born" : 1861, "year_died" : 1927, "nationality" : "Hungary" },
//  { "_id" : 3, "last_name" : "Ostroumova", "first_name" : "Anna", "year_born" : 1871, "year_died" : 1955, "nationality" : "Russia" },
//  { "_id" : 4, "last_name" : "Van Gogh", "first_name" : "Vincent", "year_born" : 1853, "year_died" : 1890, "nationality" : "Holland" },
//  { "_id" : 5, "last_name" : "Maurer", "first_name" : "Alfred", "year_born" : 1868, "year_died" : 1932, "nationality" : "USA" },
//  { "_id" : 6, "last_name" : "Munch", "first_name" : "Edvard", "year_born" : 1863, "year_died" : 1944, "nationality" : "Norway" },
//  { "_id" : 7, "last_name" : "Redon", "first_name" : "Odilon", "year_born" : 1840, "year_died" : 1916, "nationality" : "France" },
//  { "_id" : 8, "last_name" : "Diriks", "first_name" : "Edvard", "year_born" : 1855, "year_died" : 1930, "nationality" : "Norway" }
//])
//db.artists.find()
//db.artists.aggregate([{
//$bucket:{
//groupBy:"$year_born",
//boundaries:[1840,1850,1860,1880],
//default:"Other",
//output:{
//    "count":{$sum:1},
//    "avg_year_born":{$avg:"$year_born"},
//    "min_year_born":{$min:"$year_born"},
//    "max_year_born":{$max:"$year_born"},
//    "artist":{
//        $push:{
//            "name":{$concat:["$first_name"," ","$last_name"]},
//            "year_born":"$year_born",
//            }}
//}}}])

//db.artists.aggregate([{
//$bucket:{
//    groupBy:"$_id",
//    boundaries:[2,3,5],
//    default:".other",
//    output:{
//        "artist":{
//            $push:{"name":"$first_name",
//                
//      }}}}
//}])

db.market.aggregate([{
    $bucket:{
        groupBy:"$LINENETTOTAL",
        boundaries:[0,5,8,10,15,30,40,50],
        default:"Other",
        output:{
             "count":{$sum:1},
             "total_spend":{$sum:"$LINENETTOTAL"},
             "avg_spend":{$avg:"$LINENETTOTAL"}
        }}
},

{$project:{"avg_spend":0}},
{$out:{db:"market",coll:"marketAgg"}} //output documente eklerken yaptığımız
// aggregation sorgusunu out ile collection şeklinde depolanabilir
])




















