//db.exampleQuery.aggregate([{
//    $group:{_id:"$job",
//        total:{$sum:1}
// }},
//       {$sort:{total:-1}}])
                                //

//db.exampleQuery.aggregate([
// {
//    $match:{city:"İstanbul"}
//}, {
//        $group:{_id:"$city",
//        age_avg:{$avg:"$age"},
//        year_avg:{$avg:"$b_year"}}
//    }
//])

                                  //
//db.exampleQuery.aggregate([{
//    $group:{_id:null,
//    en_buyuk:{$max:"$age"},
//    en_kucuk:{$min:"$age"}}
//}])

                                //
//db.exampleQuery.aggregate([{
//    $sort:{age:-1}},
//    {$limit:3}])

                                    //
//db.exampleQuery.aggregate([
//{
//    $match:{age:{$gte:30}}
//    
//},
//{$project:{name:1,job:1,_id:0}}
//])
                                      //
//db.exampleQuery.aggregate([
//{$group:{_id:"$job",
//kisi_sayisi:{$sum:1}}
//}])
                                   //

//db.exampleQuery.aggregate([
//{
//    $match:{city:"İstanbul"}
//},
//{$group:{_id:"$job",
//    yas_ort:{$avg:"$age"}}}])

                               //
//use mongoExample
//db.exampleQuery.aggregate([
//{
//    $bucket:{
//        groupBy:"$age",
//        boundaries:[10,30,50],
//        default:"Other",
//        output:{
//            kisi_Sayisi:{$sum:1},
//            ort_yas:{$avg:"$age"},
//            enGenc:{$min:"$age"},
//            enYasli:{$max:"$age"}}} 
//}])
        
                                     //
//db.exampleQuery.aggregate([
//
//{
//    $project:{
//        _id:0,
//        fullName:{$concat:["$name"," ","$surname"]},
//        yas_bilgisi:{
//            yas:"$age",
//            dogumyili:"$b_year"},
//            sehir:"$city" }
//}])

                                //
//db.createCollection("orders")
//db.createCollection("customers")

                                           //
//db.orders.aggregate([ //birincil koleksiyonum olarak ordersı aldım
//
//{$lookup:{
//    from:"customers",
//    localField:"musteriId",
//    foreignField:"_id",
//    as:"musteri_bilgisi"
//}},
//{$unwind:"$musteri_bilgisi"},
//{$match:{"musteri_bilgisi.sehir":"İstanbul"}}])
 
                                                        //
//db.orders.aggregate([
//{
//    $group:{_id:"$musteriId",
//        toplam_siparis_tutari:{$sum:"$fiyat"},
//        siparis_Sayisi:{$sum:1}
// }}])
 
                                                        //
                                                        
//db.orders.aggregate([
//{
//    $lookup:{
//        from :"customers",
//        localField :"musteriId",
//        foreignField :"_id",
//        as :"musteri_bilgisi"     
//    }},
//{
//$unwind:"$musteri_bilgisi"//dizi açıp elemanları içine atma hızlandırmak için
//},
//{
//    $group:{
//_id:"$musteri_bilgisi.sehir",
//    ortalama_siparis_tutari:{$avg:"$fiyat"},
//    toplam_siparis_Adedi:{$sum:1}}}
//])

                                                   /////////
//db.orders.aggregate([
//{
//    $lookup:{
//        from:"customers",
//        localField:"musteriId",
//        foreignField:"_id",
//        as: "musteri_bilgisi"
//    },
//   
//   
//},    {
//        $unwind:"$musteri_bilgisi"
//     },
//     {
//         $match:{"musteri_bilgisi.sehir":"İstanbul"}
//     },
//     {$project:{_id:0,
//     siparisNo:"$siparisNo",
//     urun:"$urunAdi",
//     fiyat:"$fiyat",
//     musteri_Adi:"$musteri_bilgisi.ad"
//     }}])

                                   ///////
//db.orders.aggregate([
//{
//    $lookup:{
//        from:"customers",
//        localField:"musteriId",
//        foreignField:"_id",
//        as:"musteri_bilgisi"
//    } 
//},
//{ 
//    $unwind:"$musteri_bilgisi"
//},
//{
//    $match:{"musteri_bilgisi.sehir":"Ankara"}
//},
//{
//    $count:"istanbuldan_gelen_siparis_Adedi"
//}])

                                              /////////
//db.exampleQuery.aggregate([
//{
//    $match:{city:"İstanbul"}
//},
//{
//    $group:{_id:"$job",
//    istteki_meslek_sayilari:{$sum:1}}
//}])

                                       ////////////////
//db.orders.aggregate([
//{ 
//    $group:{_id:"$musteriId",
//    toplam_Siparis_tutari:{$sum:"$fiyat"}}
//},
//{
//    $out:"musteri_Raporu" // calısan sorguyu musteri_raporu adlı collectiona gonderdık
//}
//])

                                              /////
//db.orders.aggregate([
//{    
//    $group:{_id:"$musteriId",
//    toplam_Satis:{$sum:1},
//    toplam_fiyat:{$sum:"$fiyat"}
//    }
//    
//},
//{
//    $sort:{toplam_Satis:-1}
//},
//{
//    $limit:1
//}
//])
                            /////////////////
                            
//db.orders.aggregate([
//
//{
//    $group:{_id:"$musteriId",
//    ort_siparis:{$avg:"$fiyat"}}
//},
//
//{$lookup:{
//    from:"customers",
//    localField:"_id",
//    foreignField:"_id",
//    as:"musteri_info"    
//}},
//{
//    $unwind:"$musteri_info"
//},
//
//{
//    $project:{_id:0,
//    musteriAdi:"$musteri_info.ad",
//    sehir:"$musteri_info.sehir",
//    ort_fiyat:"$ort_siparis"}
//}
//])

//db.orders.aggregate([
//{
//    $match:{"urunAdi":"Laptop"}
//},
//{
//    $lookup:{
//        from:"customers",
//        localField:"musteriId",
//        foreignField:"_id",
//        as:"musteri_info"
//    }
//},
//{
//    $unwind:"$musteri_info"
//},{
//    $project:{_id:0,
//    siparisNo:"$siparisNo",
//    siparis_veren:"$musteri_info.ad",
//    sehir:"$musteri_info.sehir"}
//}
//])

                                       /////

                                      
db.orders.aggregate([
  {
    $lookup: {
      from: "customers",
      localField: "musteriId",
      foreignField: "_id",
      as: "musteri_info"
    }
  },
  { $unwind: "$musteri_info" },
  {
    $group: {
      _id: "$musteriId",
      total_fiyat: { $sum: "$fiyat" },
      isim: { $first: "$musteri_info.ad" },
      sehir: { $first: "$musteri_info.sehir" }
    }
  },
  {
    $project: {
      _id: 0,
      isim: 1,
      sehir: 1,
      total_fiyat: 1
    }
  }
])














