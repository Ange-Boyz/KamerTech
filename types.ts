
export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Business' | 'Creative' | 'Gaming' | 'Ultraportable' | '2-in-1' | 'Student';
  description: string;
  image: string;
  gallery: string[];
  specs: {
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
  };
}

export interface CartItem extends Product {
  quantity: number;
}
