const Workspace = require(
  "../models/Workspace"
);

const workspaceAccess =
  async (req, res, next) => {
    try {
      const workspaceId =
        req.params.workspaceId ||
        req.body.workspaceId;

      const workspace =
        await Workspace.findById(
          workspaceId
        );

      if (!workspace) {
        return res.status(404).json({
          message:
            "Workspace not found",
        });
      }

      const member =
        workspace.members.find(
          (m) =>
            m.user.toString() ===
            req.user._id.toString()
        );

      if (!member) {
        return res.status(403).json({
          message:
            "Access denied",
        });
      }

      req.workspace =
        workspace;

      req.workspaceRole =
        member.role;

      next();
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

module.exports = {
  workspaceAccess,
};