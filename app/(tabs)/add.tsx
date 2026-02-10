import { View , TextInput , Button,StyleSheet,Text} from "react-native";
import { useState ,useEffect} from "react";
import AsyncStoreage from "@react-native-async-storage/async-storage"
type Book = {
    id :string,
    name :string,
    price : string
}


export default function Add(){
    const [bookName, setBookName] = useState("")
    const [bookPrice, setBookPrice] = useState("")
    const [allBook, setAllBook] = useState<Book[]>([])


        useEffect (() => {
            loadBook()


        },[allBook])

        async function loadBook(){
            const data = await AsyncStoreage.getItem("book")
            if (data != null){
                setAllBook(JSON.parse(data))
            }
        }


        async function addBook(){
            const book ={
                id : Date.now().toString(),
                name :  bookName,
                price : bookPrice
            }
            console.log(book)

            const newBook = [...allBook,book]
            await AsyncStoreage.setItem("book",JSON.stringify(newBook))
            setAllBook(newBook)

            setBookName("")
            setBookPrice(""

            )
        }
   
        return(
        <View style={{ alignItems:"center",}}>
            <Text>ชื่อหนังสือ</Text>
            <TextInput value={bookName } onChangeText={setBookName} style={myStyle.input} />
            <Text>ราคาหนังสือ</Text>
            <TextInput value={bookPrice} onChangeText={setBookPrice} style={myStyle.input}/>
            <Button title="บันทึก" onPress={ () => addBook()} />
        </View>
    )
}

    

const myStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1C1C1E", 
    paddingTop: 50,
  },
  container1: {
    alignSelf: "center",
    width: "90%",
    backgroundColor: "#D0E8F2",
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
  },

  input: {
    width: "100%",         
    backgroundColor: "white",  
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,  
    borderWidth: 1,
    borderColor: "#4988C4",
    fontSize: 16,
  },

  text: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2C5E8A",
    marginBottom: 5,
  },

 button: {
    backgroundColor: "#2C5E8A",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
  }
});
