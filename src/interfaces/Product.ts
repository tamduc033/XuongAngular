export default interface Product{
    id: number | string;
    name: string;
    image: string;
    description?: string;
    categoryId: number | string;
    price: number;
    sale: number;

}