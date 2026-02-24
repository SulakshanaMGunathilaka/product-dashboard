import { useState } from "react";
import "./AddRatingSection.scss";

interface AddRatingSectionProps {
  productTitle: string;
}

const AddRatingSection = ({ productTitle }: AddRatingSectionProps) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="add-rating add-rating--submitted" aria-live="polite">
        <p className="add-rating-thanks">Thank you for your review!</p>
        <p className="add-rating-subtext">Your rating has been recorded.</p>
      </section>
    );
  }

  return (
    <section className="add-rating" aria-label="Add your rating">
      <h4>Add Your Review</h4>
      <form onSubmit={handleSubmit} className="add-rating-form">
        <div className="add-rating-stars">
          <span className="add-rating-label">Rating</span>
          <div className="star-row" role="group" aria-label={`Rate ${productTitle} from 1 to 5 stars`}>
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                className={`star-btn ${(hoverRating || rating) >= star ? "active" : ""}`}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`${star} star${star > 1 ? "s" : ""}`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div className="add-rating-comment">
          <label htmlFor="rating-comment">Comment (optional)</label>
          <textarea
            id="rating-comment"
            rows={3}
            placeholder="Share your experience with this product..."
            value={comment}
            onChange={e => setComment(e.target.value)}
            className="add-rating-textarea"
          />
        </div>

        <button
          type="submit"
          className="add-rating-submit"
          disabled={rating === 0}
        >
          Submit Review
        </button>
      </form>
    </section>
  );
};

export default AddRatingSection;
