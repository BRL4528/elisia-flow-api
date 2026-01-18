import { v4 as uuidv4 } from 'uuid';
import { flowQueue } from '../queues/flowQueue';
// Mock database para o MVP
let flows = [];
export class FlowController {
    async create(req, res) {
        try {
            const flowData = req.body;
            // Validação básica (conforme item 1 do prompt)
            if (!flowData.nodes || flowData.nodes.length === 0) {
                return res.status(400).json({ error: "Missing initial node" });
            }
            const flowId = uuidv4();
            const newFlow = {
                id: flowId,
                ...flowData,
                version: 1,
                status: 'created',
                active: false,
                created_at: new Date(),
                updated_at: new Date(),
            };
            flows.push(newFlow);
            return res.status(201).json({
                flow_id: flowId,
                status: "created",
                version: 1
            });
        }
        catch (error) {
            return res.status(500).json({ error: "Internal server error" });
        }
    }
    async show(req, res) {
        const { flow_id } = req.params;
        const flow = flows.find(f => f.id === flow_id);
        if (!flow) {
            return res.status(404).json({ error: "Flow not found" });
        }
        return res.json(flow);
    }
    async update(req, res) {
        const { flow_id } = req.params;
        const flowIndex = flows.findIndex(f => f.id === flow_id);
        if (flowIndex === -1) {
            return res.status(404).json({ error: "Flow not found" });
        }
        const updatedFlow = {
            ...flows[flowIndex],
            ...req.body,
            version: flows[flowIndex].version + 1,
            updated_at: new Date(),
        };
        flows[flowIndex] = updatedFlow;
        return res.json({
            flow_id: updatedFlow.id,
            version: updatedFlow.version,
            status: "updated"
        });
    }
    async delete(req, res) {
        const { flow_id } = req.params;
        flows = flows.filter(f => f.id !== flow_id);
        return res.json({ status: "deleted" });
    }
    async activate(req, res) {
        const { flow_id } = req.params;
        const { active } = req.body;
        const flowIndex = flows.findIndex(f => f.id === flow_id);
        if (flowIndex === -1) {
            return res.status(404).json({ error: "Flow not found" });
        }
        flows[flowIndex].active = active;
        return res.json({ status: active ? "activated" : "deactivated" });
    }
    async list(req, res) {
        // No MVP retornamos todos, mas o prompt sugere filtros por tenant/user
        const summary = flows.map(f => ({
            id: f.id,
            name: f.name,
            active: f.active,
            version: f.version
        }));
        return res.json(summary);
    }
    async execute(req, res) {
        const { flow_id } = req.params;
        const flow = flows.find(f => f.id === flow_id);
        if (!flow) {
            return res.status(404).json({ error: "Flow not found" });
        }
        // Adiciona na fila do BullMQ para execução assíncrona
        await flowQueue.add(`exec-${flow_id}`, {
            flowId: flow_id,
            data: req.body.data || {}
        });
        return res.json({ status: "queued", flow_id });
    }
}
//# sourceMappingURL=FlowController.js.map