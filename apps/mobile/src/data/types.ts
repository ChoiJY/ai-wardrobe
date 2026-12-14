export type Category = '아우터' | '상의' | '하의' | '신발' | '기타';
export type Product = { id: string; brand: string; model: string; season?: string; wash?: string; color?: string; imageUri?: string; sourceUrl?: string; measurements?: Record<string, number> };
export type FitFeedback = { overall?: number; areas?: Record<string, string>; note?: string; washedOrShrunk?: boolean };
export type OwnedGarment = { id: string; productId: string; category: Category; size?: string; ownedSince?: string; feedback: FitFeedback };
