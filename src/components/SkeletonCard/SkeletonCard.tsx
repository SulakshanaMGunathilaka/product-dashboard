import "./SkeletonCard.scss";

const SkeletonCard = () => (
  <div className="skeleton" aria-hidden="true">
    <div className="skeleton__image" />
    <div className="skeleton__info">
      <div className="skeleton__line skeleton__line--short" />
      <div className="skeleton__line skeleton__line--long" />
      <div className="skeleton__line skeleton__line--medium" />
      <div className="skeleton__line skeleton__line--price" />
    </div>
  </div>
);

export default SkeletonCard;