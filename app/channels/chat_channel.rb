class ChatChannel < ApplicationCable::Channel
  def subscribed
    # Subscribe user to chat stream
    stream_from "chat_channel"
  end
  def unsubscribed
    # User left - stop streams
    stop_all_streams
  end
end