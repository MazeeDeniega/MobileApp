import React, { useEffect, useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
} from "@ionic/react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useHistory } from "react-router";

interface User {
  id: string;
  username: string;
  password: string; // or hide it
}

const DashboardPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const history = useHistory();

  const getUsers = async () => {
    const usersRef = collection(db, "accounts"); // use the accounts collection
    const snapshot = await getDocs(usersRef);
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
    setUsers(data);
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Dashboard</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>All Users / Accounts</h2>

        <IonList>
          {users.map((user) => (
            <IonItem key={user.id}>
              <IonLabel>
                <h3>{user.username}</h3>
                {/* Optionally hide password */}
                <p>Password: {user.password}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>

        <IonButton expand="block" onClick={() => history.push("/")}>
          Logout
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default DashboardPage;
