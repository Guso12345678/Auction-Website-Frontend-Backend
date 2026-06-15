// components/AuctionCard/AuctionCard.js
import styles from "./AuctionCard.module.css";
import Image from "next/image";

export default function AuctionCard({ auction, onEdit, onDelete, router }) {
    const handleCardClick = () => {
        router.push(`subastas/${auction.id}`);
      };

    return (
        <div className={styles.card}>
            <div onClick={handleCardClick}>
                {auction.image && auction.image !== "" ? (
                    <Image
                        src={auction.image}
                        alt={auction.title}
                        className={styles.image}
                        width={200}
                        height={200}
                    />
                ) : (
                    <div className={styles.imagePlaceholder}>Sin imagen disponible</div>
                )}
                <h3>{auction.title}</h3>
                <p>{auction.description}</p>
                <p><strong>Precio:</strong> ${auction.starting_price}</p>
                <p><strong>Categoría:</strong> {auction.category}</p>
            </div>
            <div className={styles.buttons}>
                <button onClick={onEdit}>Editar</button>
                <button onClick={onDelete} style={{ backgroundColor: "red" }}>Eliminar</button>
            </div>
        </div>
    );
}
