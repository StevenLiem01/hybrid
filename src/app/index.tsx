import { Redirect } from 'expo-router';
import { useEffect, useState} from 'react';
import { ActivityIndicator, View} from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebaseConfig';

export default function Index() {
  const [checking, setChecking] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
      setChecking(false);
    });
    return unsubscribe;
  }, []);

  if(checking) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <ActivityIndicator />
      </View>
    );
  }

  return <Redirect href={isLoggedIn ? './home' : './login'} />;
}