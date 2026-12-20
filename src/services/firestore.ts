import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebaseConfig';
import { Rp } from '@/constants/helper';

export type Barber = {
    id: string;
    name: string;
    specialty: string;
    rating: string;
    reviews: number;
    imageKey?: string;
    photoUrl?: string;
};

export type Product = {
    id: string;
    name: string;
    category: string;
    price: string;
    imageKey?: string;
    photoUrl?: string;
};

export type Service = {
    id: string;
    name: string;
    durationMin: number;
    price: number;
    note: string;
};

export async function fetchBarbers(): Promise<Barber[]> {
    const snapshot = await getDocs(collection(db, 'barbers'));
    return snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
            id: doc.id,
            name: String(data.name ?? ''),
            specialty: String(data.specialty ?? ''),
            rating: String(data.rating ?? '0'),
            reviews: Number(data.reviews ?? 0),
            imageKey: typeof data.imageKey === 'string' ? data.imageKey : undefined,
            photoUrl: typeof data.photoUrl === 'string' ? data.photoUrl : undefined,
        };
    });
}

export async function fetchProducts(): Promise<Product[]> {
    const snapshot = await getDocs(collection(db, 'products'));
    return snapshot.docs.map((doc) => {
        const data = doc.data();
        const rawPrice = data.price;
        const formattedPrice =
            typeof rawPrice === 'number' ? Rp(rawPrice) : String(rawPrice ?? 'Rp0');
        return {
            id: doc.id,
            name: String(data.name ?? ''),
            category: String(data.category ?? ''),
            price: formattedPrice,
            imageKey: typeof data.imageKey === 'string' ? data.imageKey : undefined,
            photoUrl: typeof data.photoUrl === 'string' ? data.photoUrl : undefined,
        };
    });
}

export async function fetchServices(): Promise<Service[]> {
    const snapshot = await getDocs(collection(db, 'services'));
    return snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
            id: doc.id,
            name: String(data.name ?? ''),
            durationMin: Number(data.durationMin ?? 30),
            price: Number(data.price ?? 0),
            note: String(data.note ?? ''),
        };
    });
}
