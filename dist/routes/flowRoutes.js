import { Router } from 'express';
import { FlowController } from '../controllers/FlowController';
const router = Router();
const flowController = new FlowController();
router.post('/', flowController.create);
router.get('/', flowController.list);
router.get('/:flow_id', flowController.show);
router.put('/:flow_id', flowController.update);
router.delete('/:flow_id', flowController.delete);
router.patch('/:flow_id/activate', flowController.activate);
router.post('/:flow_id/execute', flowController.execute);
export default router;
//# sourceMappingURL=flowRoutes.js.map