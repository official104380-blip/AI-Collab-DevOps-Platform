const express = require("express");
const router = express.Router();

const {
  createProject,
  getProjects,
} = require("../controllers/projectController");

const {
  protect,
} = require("../middleware/authMiddleware");

const {
  workspaceAccess,
} = require("../middleware/workspaceMiddleware");

const {
  allowRoles,
} = require("../middleware/roleMiddleware");

router.post(
  "/",
  protect,
  workspaceAccess,
  allowRoles("admin", "leader"),
  createProject
);

router.get(
  "/workspace/:workspaceId",
  protect,
  workspaceAccess,
  getProjects
);

module.exports = router;