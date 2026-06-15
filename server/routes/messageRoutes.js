const express =
  require(
    "express"
  );

const router =
  express.Router();

const {
  saveMessage,
  getMessages,
} = require(
  "../controllers/messageController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

router.post(
  "/",
  protect,
  saveMessage
);

router.get(
  "/:workspaceId",
  protect,
  getMessages
);

module.exports =
  router;