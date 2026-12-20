import { useRouter } from "expo-router";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { ArrowRight, Check, Clock, Plus, Scissors, Star } from 'lucide-react-native';
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from '../../../firebaseConfig';
import { onAuthStateChanged, type User } from "firebase/auth";

import Button from '@/components/ui/button';
import { colors } from '@/constants/palette';
import { booking } from '@/constants/dummy';
import { resolveImage } from '@/constants/images';
import { fetchBarbers, fetchProducts, type Barber, type Product } from '@/services/firestore';

function SectionHeader({ title }: { title: string }) {
    const router = useRouter();
    return (
        <View className="mb-3 w-full flex-row items-center justify-between">
            <Text className="font-body-semibold text-title text-ink">{title}</Text>
            <Pressable
                onPress={() => router.push('/booking')}
                hitSlop={12}
                accessibilityRole="link"
                className="flex-row items-center gap-1">
                <Text className="font-body-semibold text-caption text-pole"></Text>
                <ArrowRight size={14} strokeWidth={1.5} color={colors.pole} />
            </Pressable>
        </View>
    );
}

function BarberCard({
    barber,
    favorite,
    onToggleFavorite,
}: {
    barber: Barber;
    favorite: boolean;
    onToggleFavorite: () => void;
}) {
    const router = useRouter();
    const photo = resolveImage(barber.photoUrl ?? barber.imageKey);
    return (
        <View className="w-[210px] gap-2 rounded-card border border-border bg-card p-3">
            <View className="h-[210px] w-full items-center justify-center overflow-hidden rounded-control border border-border bg-muted">
                {photo ? (
                    <Image
                        source={photo}
                        style={{ width: '100%', height: '100%' }}
                        contentFit="cover"
                    />
                ) : (
                    <Scissors size={32} strokeWidth={1.5} color={colors.inkMuted} />
                )}

                {favorite ? (
                    <View className="absolute left-2 top-2 rounded-full bg-pole px-2.5 py-1">
                        <Text className="font-body-semibold text-caption text-paper">Langgananmu</Text>
                    </View>
                ) : null}

                <Pressable
                    onPress={onToggleFavorite}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel={
                        favorite ? `Lepas ${barber.name} dari langganan` : `Jadikan ${barber.name} langganan`
                    }
                    className="absolute right-2 top-2 h-7 w-7 items-center justify-center rounded-full border border-border bg-card">
                    <Star
                        size={16}
                        strokeWidth={1.5}
                        color={favorite ? colors.pole : colors.inkFaint}
                        fill={favorite ? colors.pole : 'none'}
                    />
                </Pressable>
            </View>

            <View>
                <Text numberOfLines={1} className="font-body-semibold text-title text-ink">
                    {barber.name}
                </Text>
                <Text className="font-body text-caption text-ink-muted">{barber.specialty}</Text>
                <View className="mt-1 flex-row items-center gap-1">
                    <Star size={14} strokeWidth={1.5} color={colors.pole} fill={colors.pole} />
                    <Text className="font-body-semibold text-caption text-ink">{barber.rating}</Text>
                    <Text className="font-body text-caption text-ink-muted">({barber.reviews} ulasan)</Text>
                </View>
            </View>

            <Pressable
                onPress={() => router.push('/booking')}
                accessibilityRole="button"
                className="items-center rounded-lg border border-border bg-muted py-2 active:bg-border">
                <Text className="font-body-semibold text-caption text-ink">Pilih Barber</Text>
            </Pressable>
        </View>
    );
}

function ProductCard({ product }: { product: Product }) {
    const router = useRouter();
    const photo = resolveImage(product.photoUrl ?? product.imageKey);
    return (
        <View className="w-[48.5%] justify-between rounded-card border border-border bg-card p-3">
            <View className="gap-1">
                <View className="mb-1 h-[140px] w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-card p-2">
                    {photo ? (
                        <Image
                            source={photo}
                            style={{ width: '100%', height: '100%' }}
                            contentFit="contain"
                        />
                    ) : (
                        <Scissors size={28} strokeWidth={1.5} color={colors.inkMuted} />
                    )}
                </View>
                <Text className="font-body text-caption text-ink-muted">{product.category}</Text>
                <Text
                    numberOfLines={2}
                    className="min-h-[36px] font-body-semibold text-[14px] leading-[18px] text-ink">
                    {product.name}
                </Text>
            </View>

            <View className="mt-2 flex-row items-center justify-between border-t border-border pt-2">
                <Text className="font-body-semibold text-title text-ink">{product.price}</Text>
                <Pressable
                    onPress={() => router.push('/marketplace')}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel={`Tambah ${product.name} ke keranjang`}
                    className="h-7 w-7 items-center justify-center rounded-md border border-border bg-muted active:bg-border">
                    <Plus size={16} strokeWidth={1.5} color={colors.ink} />
                </Pressable>
            </View>
        </View>
    );
}

export default function Home() {
    const router = useRouter();
    const [firebaseUser, setFirebaseUser] = useState<User | null>(auth.currentUser);
    const [barbers, setBarbers] = useState<Barber[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [loadingData, setLoadingData] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setFirebaseUser(user);
        });
        return unsubscribe;
    }, []);

    useEffect(() => {
        let active = true;
        async function loadMasterData() {
            try {
                setLoadError(null);
                const [barberList, productList] = await Promise.all([
                    fetchBarbers(),
                    fetchProducts(),
                ]);
                if (!active) return;
                setBarbers(barberList);
                setProducts(productList);
            } catch {
                if (!active) return;
                setLoadError('Gagal memuat data dari server.');
            } finally {
                if (active) setLoadingData(false);
            }
        }
        loadMasterData();
        return () => {
            active = false;
        };
    }, []);

    const toggleFavorite = (id: string) =>
        setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

    const displayName = firebaseUser?.displayName || firebaseUser?.email?.split('@')[0] || 'Pengguna';
    const firstName = displayName.split(' ')[0];
    const initial = firstName.charAt(0).toUpperCase();

    const sortedBarbers = [...barbers].sort(
        (a, b) => Number(favoriteIds.includes(b.id)) - Number(favoriteIds.includes(a.id)),
    );
    const bookingBarber = barbers.find((b) => b.name === booking.barber) ?? barbers[0];
    const bookingBarberPhoto = resolveImage(bookingBarber?.photoUrl ?? bookingBarber?.imageKey);

    return (
        <SafeAreaView className="flex-1 bg-paper">
            <View className="h-16 flex-row items-center justify-between border-b border-border bg-paper px-5">
                <View className="flex-row items-center gap-3">
                    <View className="h-9 w-9 items-center justify-center rounded-full border border-border bg-muted">
                        <Scissors size={18} strokeWidth={1.5} color={colors.pole} />
                    </View>
                    <View>
                        <Text className="font-display text-headline-md text-ink">Back Room</Text>
                        <Text className="-mt-1 font-body-medium text-caption text-ink-muted">Barbershop</Text>
                    </View>
                </View>
                <View className="h-8 w-8 items-center justify-center rounded-full bg-pole">
                    <Text className="font-body-semibold text-caption text-paper">{initial}</Text>
                </View>
            </View>

            <ScrollView contentContainerClassName="pb-6" showsVerticalScrollIndicator={false}>
                <View className="mb-6 gap-1 px-5 pt-4">
                    <Text className="font-display text-headline-lg text-ink">Halo, {firstName}</Text>
                    <Text className="font-body text-body text-ink-muted">
                        Waktunya merapikan gaya rambutmu agar tetap tajam dan percaya diri.
                    </Text>
                </View>

                <View className="mb-6 px-5">
                    <Text className="mb-2 font-body-semibold text-title text-ink">Booking berikutnya</Text>
                    <View className="gap-3 rounded-card border border-border bg-card p-4">
                        <View className="flex-row items-center gap-1 self-start rounded-full bg-success-soft px-2.5 py-1">
                            <Check size={14} strokeWidth={2} color={colors.success} />
                            <Text className="font-body-semibold text-caption text-success">Terkonfirmasi</Text>
                        </View>

                        <View>
                            <Text className="font-body-medium text-caption text-ink-muted">Hari dan waktu</Text>
                            <Text className="font-body-semibold text-title text-ink">{booking.date}</Text>
                            <View className="mt-0.5 flex-row items-center gap-1">
                                <Clock size={16} strokeWidth={1.5} color={colors.pole} />
                                <Text className="font-body-semibold text-body text-pole">{booking.time}</Text>
                            </View>
                        </View>

                        <View className="flex-row items-center justify-between rounded-lg border border-border bg-muted p-3">
                            <View className="flex-1 flex-row items-center gap-3">
                                <View className="h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-border bg-card">
                                    {bookingBarberPhoto ? (
                                        <Image
                                            source={bookingBarberPhoto}
                                            style={{ width: '100%', height: '100%' }}
                                            contentFit="cover"
                                        />
                                    ) : (
                                        <Scissors size={18} strokeWidth={1.5} color={colors.pole} />
                                    )}
                                </View>
                                <View className="flex-1">
                                    <Text className="font-body-medium text-caption text-ink-muted">Barber</Text>
                                    <Text numberOfLines={1} className="font-body-semibold text-title text-ink">
                                        {booking.barber}
                                    </Text>
                                    <Text className="font-body text-caption text-ink-muted">
                                        {booking.service}
                                    </Text>
                                </View>
                            </View>
                            <View className="items-end pl-3">
                                <Text className="font-body text-caption text-ink-muted">Durasi</Text>
                                <Text className="font-body-semibold text-title text-ink">
                                    {booking.duration}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View className="mb-8 px-5">
                    <Button
                        label="Booking sekarang"
                        onPress={() => router.push('/booking')}
                        icon={<Plus size={20} strokeWidth={1.5} color={colors.paper} />}
                    />
                </View>

                {loadError ? (
                    <View className="mb-6 px-5">
                        <View className="rounded-control border border-danger/30 bg-danger-soft p-3">
                            <Text className="text-center font-body-medium text-caption text-danger">
                                {loadError}
                            </Text>
                        </View>
                    </View>
                ) : null}

                <View className="mb-8">
                    <View className="px-5">
                        <SectionHeader title="Barber langgananmu" />
                    </View>
                    {loadingData ? (
                        <View className="items-center justify-center py-8">
                            <ActivityIndicator color={colors.pole} />
                        </View>
                    ) : sortedBarbers.length === 0 ? (
                        <View className="px-5">
                            <Text className="font-body text-body text-ink-muted">
                                Belum ada data barber tersedia.
                            </Text>
                        </View>
                    ) : (
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerClassName="gap-3 px-5">
                            {sortedBarbers.map((barber) => (
                                <BarberCard
                                    key={barber.id}
                                    barber={barber}
                                    favorite={favoriteIds.includes(barber.id)}
                                    onToggleFavorite={() => toggleFavorite(barber.id)}
                                />
                            ))}
                        </ScrollView>
                    )}
                </View>

                <View className="px-5">
                    <SectionHeader title="Produk pilihan" />
                    {loadingData ? (
                        <View className="items-center justify-center py-8">
                            <ActivityIndicator color={colors.pole} />
                        </View>
                    ) : products.length === 0 ? (
                        <Text className="font-body text-body text-ink-muted">
                            Belum ada produk tersedia.
                        </Text>
                    ) : (
                        <View className="flex-row flex-wrap justify-between gap-y-3">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}