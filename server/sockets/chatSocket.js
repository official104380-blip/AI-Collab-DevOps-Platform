module.exports = (
  io
) => {
  io.on(
    "connection",
    (socket) => {
      console.log(
        "User Connected:",
        socket.id
      );

      socket.on(
        "join-workspace",
        (
          workspaceId
        ) => {
          socket.join(
            workspaceId
          );
        }
      );

      socket.on(
        "send-message",
        (
          messageData
        ) => {
          io.to(
            messageData
              .workspaceId
          ).emit(
            "receive-message",
            messageData
          );
        }
      );

      socket.on(
        "disconnect",
        () => {
          console.log(
            "User Disconnected"
          );
        }
      );
    }
  );
};