import express from "express";
const router=express.Router();
import { protectRoute } from "../middleware/auth.middleware.js";
import { getRecommendedUsers } from "../controllers/user.controller.js";
import { getMyFriends } from "../controllers/user.controller.js";
import { sendFriendRequests } from "../controllers/user.controller.js";
router.use(protectRoute);
router.get("/", getRecommendedUsers);
router.get("/friends", getMyFriends);
router.post("/friend-request/:id",sendFriendRequests)
export default router;
