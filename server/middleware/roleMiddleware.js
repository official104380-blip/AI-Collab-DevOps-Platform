const allowRoles =
  (...roles) => {
    return (
      req,
      res,
      next
    ) => {
      if (
        !roles.includes(
          req.workspaceRole
        )
      ) {
        return res
          .status(403)
          .json({
            message:
              "Insufficient permissions",
          });
      }

      next();
    };
  };

module.exports = {
  allowRoles,
};