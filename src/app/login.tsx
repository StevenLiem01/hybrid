import { Eye, EyeOff, Scissors } from 'lucide-react-native';
import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth } from '../../firebaseConfig'

import Button from '@/components/ui/button';
import TextField from '@/components/ui/text-field';
import { colors } from '@/constants/palette';
import { useRouter } from 'expo-router';

type Errors = { email?: string; password?: string };

export default function LoginScreen() {
    const router = useRouter();
    const [formError, SetFormError] = useState('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<Errors>({});
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        const next: Errors = {};
        const trimmedEmail = email.trim();

        if (!trimmedEmail.includes('@')) next.email = 'Email tidak valid';
        if (password.length < 8) next.password = 'Password minimal 8 karakter';

        setErrors(next);
        if (Object.keys(next).length > 0) return;

        setLoading(true);
        SetFormError('');

        signInWithEmailAndPassword(auth, trimmedEmail, password)
            .then((userCredential) => {
                const user = userCredential.user;
                setLoading(false);
                router.replace('./home');
        })
        .catch((error) => {
            setLoading(false);
            SetFormError('Email atau password salah');
        });
    };

    return (
        <SafeAreaView className="flex-1 bg-paper">
            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <ScrollView
                    contentContainerClassName="grow justify-center gap-6 px-5 py-6"
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}>
                    <View className="mb-6 items-center">
                        <View className="mb-3 h-16 w-16 items-center justify-center rounded-full border border-border bg-muted">
                            <Scissors size={30} strokeWidth={1.5} color={colors.pole} />
                        </View>
                        <Text className="mb-1 text-center font-display text-headline-md text-ink">
                            Back Room
                        </Text>
                        <Text className="max-w-[280px] text-center font-body text-body text-ink-muted">
                            Masuk untuk booking jadwal potong rambut
                        </Text>
                    </View>

                    <View className="mb-4 gap-4 rounded-card border border-border bg-card p-4">
                        {formError ? (
                            <View className="rounded-control bg-danger-soft border border-danger/30 p-3">
                                <Text className="text-center font-body-medium text-caption text-danger">
                                    {formError}
                                </Text>
                            </View>
                        ) : null}
                        <TextField
                            label="Email"
                            placeholder="nama@gmail.com"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            error={errors.email}
                        />

                        <TextField
                            label="Password"
                            placeholder="Masukkan Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                            autoCapitalize="none"
                            autoComplete="current-password"
                            error={errors.password}
                            right={
                                <Pressable
                                    onPress={() => setShowPassword((visible) => !visible)}
                                    hitSlop={12}
                                    accessibilityRole="button"
                                    accessibilityLabel={showPassword ? 'Sembunyikan password' : 'Lihat password'}>
                                    {showPassword ? (
                                        <EyeOff size={20} strokeWidth={1.5} color={colors.inkMuted} />
                                    ) : (
                                        <Eye size={20} strokeWidth={1.5} color={colors.inkMuted} />
                                    )}
                                </Pressable>
                            }
                        />

                        <Button label="Masuk" onPress={handleLogin} loading={loading} />
                    </View>

                    <View className="flex-row items-center justify-center gap-1">
                        <Text className="font-body text-body text-ink-muted">Belum punya akun?</Text>
                        <Pressable
                            onPress={() => router.push('./register')}
                            hitSlop={12}
                            accessibilityRole="link">
                            <Text className="font-body-semibold text-title text-pole">Daftar</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}