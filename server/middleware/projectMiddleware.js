const Project = require(
  "../models/Project"
);

const projectAccess =
  async (req, res, next) => {
    try {
      const projectId =
        req.params.projectId ||
        req.body.projectId;

      const project =
        await Project.findById(
          projectId
        );

      if (!project) {
        return res.status(404).json({
          message:
            "Project not found",
        });
      }

      req.project = project;

      next();
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

module.exports = {
  projectAccess,
};