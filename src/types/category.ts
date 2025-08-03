export interface CategoryResponse {
    message: string;
    data: Category[];
    totalCategory: number;
}

export interface Category {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
}