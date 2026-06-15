const Task = require("../models/Task");
const Project = require("../models/Project");

const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      projectId,
      priority,
      dueDate,
    } = req.body;

    if (!title || !projectId) {
      return res.status(400).json({
        message:
          "Title and project are required",
      });
    }

    const project =
      await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        message:
          "Project not found",
      });
    }

    const task = await Task.create({
      title,
      description,
      project: projectId,
      createdBy: req.user._id,
      priority,
      dueDate,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getProjectTasks =
  async (req, res) => {
    try {
      const { projectId } =
        req.params;

      const tasks =
        await Task.find({
          project: projectId,
        })
          .populate(
            "assignedTo",
            "name email"
          )
          .populate(
            "createdBy",
            "name email"
          )
          .sort({
            createdAt: -1,
          });

      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

  const updateTaskStatus =
  async (req, res) => {
    try {
      const { status } = req.body;

      const allowedStatuses = [
        "todo",
        "in-progress",
        "testing",
        "done",
      ];

      if (
        !allowedStatuses.includes(
          status
        )
      ) {
        return res.status(400).json({
          message:
            "Invalid status",
        });
      }

      const task =
        await Task.findById(
          req.params.id
        );

      if (!task) {
        return res.status(404).json({
          message:
            "Task not found",
        });
      }

      task.status = status;

      await task.save();

      res.json(task);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

  const assignTask =
  async (req, res) => {
    try {
      const { userId } =
        req.body;

      const task =
        await Task.findById(
          req.params.id
        );

      if (!task) {
        return res.status(404).json({
          message:
            "Task not found",
        });
      }

      task.assignedTo = userId;

      await task.save();

      res.json(task);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

  module.exports = {
  createTask,
  getProjectTasks,
  updateTaskStatus,
  assignTask,
};