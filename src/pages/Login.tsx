import React, { useEffect, useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
} from "@ionic/react";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useHistory } from "react-router";

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const history = useHistory();

  const accountsRef = collection(db, "accounts");

  // -------------------------------
  // Run once: create default admin if collection is empty
  // -------------------------------
  useEffect(() => {
    const ensureDefaultAccountExists = async () => {
      const snapshot = await getDocs(accountsRef);

      if (snapshot.empty) {
        await addDoc(accountsRef, {
          username: "admin",
          password: "1234",
        });
        console.log("Default admin created!");
      } else {
        console.log("Admin already exists.");
      }
    };

    ensureDefaultAccountExists();
  }, []);

  // -------------------------------
  // Manual Login Check
  // -------------------------------
  const login = async () => {
    if (!username || !password) return alert("Fill all fields!");

    const data = await getDocs(accountsRef);

    let authenticated = false;

    data.forEach((doc) => {
      const acc = doc.data();
      if (acc.username === username && acc.password === password) {
        authenticated = true;
      }
    });

    if (authenticated) {
      history.push("/dashboard");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Login</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonLabel position="floating">Username</IonLabel>
            <IonInput
              value={username}
              onIonChange={(e) => setUsername(e.detail.value!)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="floating">Password</IonLabel>
            <IonInput
              type="password"
              value={password}
              onIonChange={(e) => setPassword(e.detail.value!)}
            />
          </IonItem>
        </IonList>

        <IonButton expand="block" onClick={login}>
          Login
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default LoginPage;
