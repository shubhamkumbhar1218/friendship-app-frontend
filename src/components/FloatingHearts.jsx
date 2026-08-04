import "./FloatingHearts.css";

export default function FloatingHearts() {

  return (

    <div className="hearts">

      {Array.from({ length: 25 }).map((_, index) => (

        <span
          key={index}
          style={{
            left: Math.random() * 100 + "%",
            animationDelay: Math.random() * 5 + "s",
            fontSize: 18 + Math.random() * 25
          }}
        >
          ❤️
        </span>

      ))}

    </div>

  );

}