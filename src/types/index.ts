export interface Anime {
    mal_id: number;
    title: string;
    images: { webp: { image_url: string} };
    score: number;
    sypnopsis: string;
}

export interface JikanResponse {
    data: Anime[];
    pagination: { has_next_page: boolean; current_page: number };
}