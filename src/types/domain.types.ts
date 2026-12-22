export interface Customer {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  unitPrice: number;
}

export interface OrderInput {
  customerId: number;
  productId: number;
  quantity: number;
}

export interface OrderSummary {
  orderId: number;
  customerName: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export interface ErrorResponse {
  message: string;
}

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}