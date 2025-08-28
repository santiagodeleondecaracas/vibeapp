import { Router, Request, Response } from "express";
import productsData from "./data/products.json";

interface Product {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
  category: string;
  image: string;
}

interface PaginatedResponse<T> {
  total: number;
  page: number;
  limit: number;
  data: T[];
}

const router = Router();
const products: Product[] = productsData as Product[];

// Helper to parse boolean query params
function parseAvailable(value: unknown): boolean | null {
  if (typeof value === "boolean") return value;
  if (value == null) return null;
  const v = String(value).toLowerCase();
  if (["true", "1", "yes", "y", "on"].includes(v)) return true;
  if (["false", "0", "no", "n", "off"].includes(v)) return false;
  return null;
}

router.get("/", (req: Request, res: Response) => {
  const {
    search = "",
    sort = "name",
    order = "asc",
    page = "1",
    limit = "10",
    available,
  } = req.query as Record<string, string>;

  let items = [...products];

  // 1️⃣ Filter by availability
  const avail = parseAvailable(available);
  if (avail !== null) {
    items = items.filter((p) => p.isAvailable === avail);
  }

  // 2️⃣ Search by name or category
  const s = search.trim().toLowerCase();
  if (s) {
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        p.category.toLowerCase().includes(s)
    );
  }

  // 3️⃣ Sort
  const sortKey = sort === "price" ? "price" : "name"; // default to name
  const isDesc = order.toLowerCase() === "desc";
  items.sort((a, b) => {
    let cmp = 0;
    if (sortKey === "price") {
      cmp = a.price - b.price;
    } else {
      cmp = a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
    }
    return isDesc ? -cmp : cmp;
  });

  // 4️⃣ Pagination
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit, 10) || 10);
  const start = (pageNum - 1) * limitNum;
  const paged = items.slice(start, start + limitNum);

  const response: PaginatedResponse<Product> = {
    total: items.length,
    page: pageNum,
    limit: limitNum,
    data: paged,
  };

  res.json(response);
});

router.get("/:id", (req: Request, res: Response) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json(product);
});

export default router;

