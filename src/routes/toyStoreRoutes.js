import express from "express";
import { getAllBrinquedos, getBrinquedosById, createBrinquedos, updateBrinquedo, deleteBrinquedo} from "./../controllers/toyStoreControllers.js";

const router = express.Router();

router.get("/", getAllBrinquedos);
router.get("/:id", getBrinquedosById);
router.post("/", createBrinquedos );
router.put("/:id", updateBrinquedo)
router.delete("/:id", deleteBrinquedo)

export default router;