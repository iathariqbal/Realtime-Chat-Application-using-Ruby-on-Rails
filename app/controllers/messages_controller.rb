class MessagesController < ApplicationController
  def index
    # Load last 100 messages from database
    @messages = Message.includes(:user).recent
    @message = Message.new
  end
  def create
    @message = current_user.messages.build(message_params)
    if @message.save
      # Broadcast to ALL users in real-time
      ActionCable.server.broadcast(
        "chat_channel",
        {
          content:    @message.content,
          username:   current_user.username,
          created_at: @message.created_at.strftime("%I:%M %p"),
          user_id:    current_user.id
        }
      )
      head :ok
    else
      render json: { errors: @message.errors.full_messages },
             status: :unprocessable_entity
    end
  end
  private
  def message_params
    params.require(:message).permit(:content)
  end
end