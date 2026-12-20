import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User } from 'lucide-react-native';
import { onAuthStateChanged, signOut, type User as FirebaseUser } from 'firebase/auth';
import { auth } from '../../../firebaseConfig';

import { colors } from '@/constants/palette';
import Button from '@/components/ui/button';
import { useRouter } from 'expo-router';

export default function Profil() {
    const router = useRouter();
    const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(auth.currentUser);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setFirebaseUser(user);
        });
        return unsubscribe;
    }, []);

    const displayName =
        firebaseUser?.displayName || firebaseUser?.email?.split('@')[0] || 'Pengguna';

    const handleLogout = async () => {
        await signOut(auth);
        router.replace('/login');
    };

    return (
        <SafeAreaView className="flex-1 items-center justify-center bg-paper px-5">
            <View className="mb-4 h-20 w-20 items-center justify-center rounded-full border border-border bg-muted">
                <User size={40} strokeWidth={1.5} color={colors.pole} />
            </View>
            <Text className="text-center font-display text-headline-md text-ink">
                {displayName}
            </Text>
            <Text className="mt-1 text-center font-body text-body text-ink-muted">
                {firebaseUser?.email ?? '-'}
            </Text>

            <View className="mt-8 w-full max-w-[280px]">
                <Button variant="secondary" label="Keluar Akun" onPress={handleLogout} />
            </View>
        </SafeAreaView>
    );
}