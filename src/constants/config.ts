import { Moon, Sun, Sunset } from "lucide-react-native";
import { Slots } from '@/constants/helper';

export const hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
export const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const weekdays = ['Sen', 'Sel', 'Rabu', 'Kam', 'Jum', 'Sab', 'Min'];

export const waktu = [
    { label: 'Pagi', range: '09.00 - 11.30', Icon: Sun, slots: Slots(9 * 60, 11 * 60 + 30) },
    { label: 'Siang', range: '12.00 - 15.30', Icon: Sunset, slots: Slots(12 * 60, 15 * 60 + 30) },
    { label: 'Sore', range: '16.00 - 20.00', Icon: Moon, slots: Slots(16 * 60, 20 * 60) },
];

export const card_selected = 'border-2 border-pole bg-pole/10 p-[11px]';
export const card_idle = 'border border-border bg-card p-3';
