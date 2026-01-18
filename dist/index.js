import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import flowRoutes from './routes/flowRoutes';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3334;
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
// Rotas
app.use('/api/flows', flowRoutes);
// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});
app.listen(PORT, () => {
    console.log(`🚀 Elisia Flow API running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map