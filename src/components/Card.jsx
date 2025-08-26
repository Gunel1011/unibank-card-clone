import Button from "./Button";

const Card = ({ image, title, textcard }) => {
  return (
    <>
      <div className="cards">
        <div className="img">
          <img src={image} alt="img_name" />
        </div>
        <h2 className="card-title">{title}</h2>
        <p className="card-text">{textcard}</p>
        <Button text="Ətraflı" />
      </div>
    </>
  );
};

export default Card;
