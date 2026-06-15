const Message =
  require(
    "../models/Message"
  );

  const saveMessage =
  async (req, res) => {
    try {
      const {
        workspaceId,
        content,
      } = req.body;

      const message =
        await Message.create(
          {
            workspace:
              workspaceId,
            sender:
              req.user._id,
            content,
          }
        );

      res.status(201).json(
        message
      );
    } catch (
      error
    ) {
      res.status(500).json(
        {
          message:
            error.message,
        }
      );
    }
  };

  const getMessages =
  async (req, res) => {
    try {
      const messages =
        await Message.find(
          {
            workspace:
              req.params
                .workspaceId,
          }
        )
          .populate(
            "sender",
            "name email"
          )
          .sort({
            createdAt: 1,
          });

      res.json(
        messages
      );
    } catch (
      error
    ) {
      res.status(500).json(
        {
          message:
            error.message,
        }
      );
    }
  };

  module.exports = {
  saveMessage,
  getMessages,
};