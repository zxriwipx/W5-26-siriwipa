
import { View, TextInput, Button, StyleSheet,Text, FlatList, TouchableOpacity } from "react-native";
import { useState, useEffect} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Book = {
   id :string;
    name:string;
    price:string;
}

export default function Home(){

   const [allBook,setAllBook] = useState<Book[]>([]);

   useEffect(() => {
      loadBook()
   },[allBook])

   async function loadBook(){
      const data = await AsyncStorage.getItem("book");
      if(data !== null){
         setAllBook (JSON.parse(data));
      }  
   }

   async function removeBook(id:string) {
      const newBook = allBook.filter((_, i) => _.id != id)
      await AsyncStorage.setItem("book", JSON.stringify(newBook))
      setAllBook(newBook)
      
   }


   return(
    <View style={{flex:1,backgroundColor:"#1C1C1E",paddingTop:50}}>
      

      <FlatList
      contentContainerStyle={{paddingBottom:20}}
         data={allBook}
         keyExtractor={(item)=> item.id.toString()}
         renderItem={({item})=>(
            <View style={{ borderStyle:"solid",borderColor:"#4988C4", borderWidth:1,padding:15,marginBottom:15,borderRadius:15,width:'90%',alignItems:"center",marginTop:10,backgroundColor:"#E3F2fd",alignSelf:"center"}} >
               <Text>รหัส :{item.id} </Text>
               <Text>เรื่อง :{item.name}</Text>
               <Text>ราคา :{item.price} </Text>
               <TouchableOpacity onPress={() => removeBook(item.id)} style={{backgroundColor:"#2C5E8A",paddingVertical:10,paddingHorizontal:20,borderRadius:8,marginTop:10,width:'100%',alignItems:'center'}}>
                  <Text style={{color:"white" , textAlign:"center",fontWeight:"bold"}}>ลบ</Text>
               </TouchableOpacity>
               </View>
          )}
      />

   </View>
   ) 
}