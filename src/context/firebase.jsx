import { createContext, useContext, useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  query,
  where,
} from "firebase/firestore";



const FirebaseContext = createContext(null);

const firebaseConfig = {
  apiKey: "AIzaSyDPLrWDWrE1jrNfmBNvjoNtF4jErFfptUM",
  authDomain: "parthautoconsult.firebaseapp.com",
  projectId: "parthautoconsult",
  storageBucket: "parthautoconsult.firebasestorage.app",
  messagingSenderId: "981562871820",
  appId: "1:981562871820:web:9a70320b19b4a0b23d1e29",
  measurementId: "G-HWBNYVV7XW"
};



export const useFirebase = () => useContext(FirebaseContext);
const firebaseApp = initializeApp(firebaseConfig);
const firestore = getFirestore(firebaseApp);
const firebaseAuth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
      prompt: 'select_account'
    });
export const FirebaseProvider = ({ children }) => {
 const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    onAuthStateChanged(firebaseAuth, (user) => {
      user?.email=='harshilp4636@gmail.com'?setAdmin(true):setAdmin(false);
      
      if (user) setUser(user);
      else setUser(null);
    });
  }, []);
        const addData = async (data) => {
        try {  
          console.log(data);
            return await addDoc(collection(firestore, "appointments"), data);  
            // console.log(a);



        }catch (error) {}
          throw new Error("Error adding document: ", error);
        }

        const fetchData = async () =>{
          try {
            const querySnapshot = await getDocs(collection(firestore, "appointments"));
            const appointments = [];
            querySnapshot.forEach((doc) => {
              appointments.push({ id: doc.id, ...doc.data() });
            }
            );
            return appointments;
          } 
          catch (error) {
            throw new Error("Error fetching documents: ", error);
          }
          
        }


  const listAllReq = () => {
    return getDocs(collection(firestore, "appointments"));
  };

        

  const signupUserWithEmailAndPassword = (email, password) =>
    createUserWithEmailAndPassword(firebaseAuth, email, password);


  const signinWithGoogle = () => signInWithPopup(firebaseAuth, googleProvider);


  const singinUserWithEmailAndPass = (email, password) =>
    signInWithEmailAndPassword(firebaseAuth, email, password);
  
  const isLoggedIn = user ? true : false;
    return(
    <FirebaseContext.Provider value={{ admin,listAllReq,isLoggedIn, addData,singinUserWithEmailAndPass,signinWithGoogle,signupUserWithEmailAndPassword }}>
      {children}
    </FirebaseContext.Provider>
)

}