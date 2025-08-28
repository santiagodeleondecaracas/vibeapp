import express from 'express';
import cors from 'cors';
import productsRouter from './products.router';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// mount router
app.use('/products', productsRouter);

app.listen(PORT, () => {
  console.log(`✅ API running at http://localhost:${PORT}`);
});
