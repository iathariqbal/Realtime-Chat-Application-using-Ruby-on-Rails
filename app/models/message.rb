class Message < ApplicationRecord
  belongs_to :user
  validates :content,
            presence: true,
            length: { minimum: 1, maximum: 500 }
  # Get last 100 messages
  scope :recent, -> { order(created_at: :asc).last(100) }
end