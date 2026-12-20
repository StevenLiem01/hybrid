import type { ImageSourcePropType } from 'react-native';

export const imageMap: Record<string, ImageSourcePropType> = {
    'ahmad-ianus': require('@/components/icon/ahmad-ianus.png'),
    'muhammad-rizal': require('@/components/icon/muhammad-rizal.png'),
    'drogba': require('@/components/icon/drogba.png'),
    'kahf-pomade': require('@/components/icon/kahf-pomade.jpg'),
    'makarizo-advisor': require('@/components/icon/makarizo-advisor.png'),
    'kahf-beard-serum': require('@/components/icon/kahf-beard-serum.png'),
    'trimmer': require('@/components/icon/trimmer.png'),
};

export function resolveImage(keyOrUrl?: string): ImageSourcePropType | undefined {
    if (!keyOrUrl) return undefined;
    if (keyOrUrl.startsWith('http://') || keyOrUrl.startsWith('https://')) {
        return { uri: keyOrUrl };
    }
    return imageMap[keyOrUrl];
}
