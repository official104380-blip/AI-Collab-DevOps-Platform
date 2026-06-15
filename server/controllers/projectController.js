const Project = require("../models/Project");
const Workspace = require("../models/Workspace");

const createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      workspaceId,
    } = req.body;

    if (!title || !workspaceId) {
      return res.status(400).json({
        message:
          "Title and workspace are required",
      });
    }

    const workspace =
      await Workspace.findById(
        workspaceId
      );

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found",
      });
    }

    const isMember =
      workspace.members.includes(
        req.user._id
      );

    if (!isMember) {
      return res.status(403).json({
        message:
          "Not authorized for this workspace",
      });
    }

    const project =
      await Project.create({
        title,
        description,
        workspace: workspaceId,
        members: [req.user._id],
      });
 workspace.projects.push(project._id);
await workspace.save(); 

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getProjects = async (
  req,
  res
) => {
  try {
    const { workspaceId } =
      req.params;

    const projects =
      await Project.find({
        workspace: workspaceId,
      })
        .populate(
          "members",
          "name email"
        )
        .sort({
          createdAt: -1,
        });

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createProject,
  getProjects,
};