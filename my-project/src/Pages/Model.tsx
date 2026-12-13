import { useRef, useState } from "react";
import type {
    PointerEvent as ReactPointerEvent,
    AnimationEvent as ReactAnimationEvent,
} from "react";

const products = [
    {
        id: 1,
        name: "PUFFER JACKET",
        category: "WINTER COLLECTION",
        price: 1299000,
        image: "/images/model-1.jpeg",
        colors: [
            { name: "Black", hex: "#171717" },
            { name: "Gray", hex: "#888888" },
            { name: "Cream", hex: "#D8CEBC" },
        ],
    },
    {
        id: 2,
        name: "OVERSIZED HOODIE",
        category: "WINTER COLLECTION",
        price: 899000,
        image: "/images/modei-2.jpeg",
        colors: [
            { name: "Black", hex: "#171717" },
            { name: "White", hex: "#EEEEEE" },
            { name: "Brown", hex: "#75533F" },
        ],
    },
    {
        id: 3,
        name: "TACTICAL JACKET",
        category: "WINTER COLLECTION",
        price: 1499000,
        image: "/images/model-3.jpeg",
        colors: [
            { name: "Black", hex: "#171717" },
            { name: "Olive", hex: "#62664A" },
            { name: "Gray", hex: "#888888" },
        ],
    },
    {
        id: 4,
        name: "WINTER PARKA",
        category: "WINTER COLLECTION",
        price: 1599000,
        image: "/images/hero-model.png",
        colors: [
            { name: "Black", hex: "#171717" },
            { name: "Cream", hex: "#D8CEBC" },
            { name: "Olive", hex: "#62664A" },
        ],
    },
];

// 8 POSISI DI DALAM LINGKARAN
const galleryItems = Array.from({ length: 8 }, (_, index) => ({
    ...products[index % products.length],
    galleryIndex: index,
}));

const ANGLE_STEP = 360 / galleryItems.length;

export default function Model() {
    const [rotation, setRotation] = useState(0);

    const [selectedProduct, setSelectedProduct] =
        useState<(typeof products)[number] | null>(null);

    const [selectedColor, setSelectedColor] = useState("Black");
    const [quantity, setQuantity] = useState(1);
    const [isClosing, setIsClosing] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const dragRef = useRef({
        active: false,
        moved: false,
        lastX: 0,
    });

    const formatPrice = (price: number) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(price);

    // MEMBUKA PRODUK
    const openProduct = (product: (typeof products)[number]) => {
        setIsClosing(false);
        setSelectedProduct(product);
        setSelectedColor(product.colors[0].name);
        setQuantity(1);
    };

    // MENUTUP PRODUK DENGAN ANIMASI
    const closeProduct = () => setIsClosing(true);

    const handleModalAnimationEnd = (
        e: ReactAnimationEvent<HTMLDivElement>,
    ) => {
        if (e.target !== e.currentTarget || !isClosing) return;
        setSelectedProduct(null);
        setIsClosing(false);
    };

    // KLIK CARD: PUTAR SAMPAI KE DEPAN
    const focusCard = (index: number) => {
        if (dragRef.current.moved) {
            dragRef.current.moved = false;
            return;
        }

        setRotation(-index * ANGLE_STEP);
    };

    // DRAG MOUSE / SWIPE HP
    const handlePointerDown = (
        e: ReactPointerEvent<HTMLDivElement>,
    ) => {
        if (selectedProduct) return;

        dragRef.current = {
            active: true,
            moved: false,
            lastX: e.clientX,
        };

        setIsDragging(true);

        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (
        e: ReactPointerEvent<HTMLDivElement>,
    ) => {
        if (!dragRef.current.active) return;

        const delta = e.clientX - dragRef.current.lastX;

        if (Math.abs(delta) > 1) {
            dragRef.current.moved = true;
        }

        dragRef.current.lastX = e.clientX;

        setRotation((prev) => prev + delta * 0.4);
    };

    const handlePointerUp = () => {
        dragRef.current.active = false;
        setIsDragging(false);
    };

    // PESAN WHATSAPP
    const orderProduct = () => {
        if (!selectedProduct) return;

        const phone = "6281234567890";

        const message = `Halo UNFRAME!

Saya ingin memesan:

Produk: ${selectedProduct.name}
Warna: ${selectedColor}
Jumlah: ${quantity}
Total: ${formatPrice(selectedProduct.price * quantity)}

Mohon informasi ketersediaan produk.`;

        window.open(
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
            "_blank",
        );
    };

    return (
        <section
            id="model"
            className="
                relative min-h-screen
                overflow-hidden
                bg-[#080808]
                px-5 py-10
                text-white
                md:px-12 md:py-12
            "
        >
            {/* HEADER */}

            <div className="relative z-10 flex items-start justify-between">
                <div>
                    <p className="
                        mb-3 text-[9px]
                        tracking-[0.35em]
                        text-gray-500
                    ">
                        UNFRAME® — WINTER COLLECTION
                    </p>

                    <h2 className="
                        text-4xl font-black
                        uppercase leading-[0.9]
                        tracking-tighter
                        md:text-6xl
                    ">
                        SHOP THE
                        <br />
                        ARMOR.
                    </h2>
                </div>

                <p className="
                    hidden text-right
                    text-[9px] uppercase
                    leading-relaxed
                    tracking-[0.2em]
                    text-gray-500
                    md:block
                ">
                    Designed for the cold.
                    <br />
                    Built for every movement.
                    <br />
                    Wear your own identity.
                </p>
            </div>

            {/* CIRCULAR SHOWCASE */}

            <div
                className="
                    relative mt-10
                    flex h-[480px]
                    w-full items-center
                    justify-center
                    overflow-hidden
                    cursor-grab
                    active:cursor-grabbing
                    select-none
                    md:mt-0 md:h-[650px]
                "
                style={{
                    perspective: "1400px",
                    touchAction: "pan-y",
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onLostPointerCapture={handlePointerUp}
            >
                {/* ROTATING CYLINDER */}

                <div
                    className="
                        relative
                        h-[360px] w-[260px]
                        md:h-[460px] md:w-[320px]
                    "
                    style={{
                        transform: `rotateZ(-20deg) rotateY(${rotation}deg)`,
                        transformStyle: "preserve-3d",
                        transition: isDragging
                            ? "none"
                            : "transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1)",
                    }}
                >
                    {galleryItems.map((product, index) => {
                        const angle = index * ANGLE_STEP;

                        return (
                            <div
                                key={index}
                                onClick={() => focusCard(index)}
                                className="
                                    absolute left-1/2 top-1/2
                                    h-[330px] w-[220px]
                                    -ml-[110px] -mt-[165px]
                                    overflow-hidden
                                    rounded-2xl
                                    bg-[#202020]
                                    md:h-[400px] md:w-[280px]
                                    md:-ml-[140px] md:-mt-[200px]
                                    cursor-pointer
                                "
                                style={{
                                    transform: `
                                        rotateY(${angle}deg)
                                        translateZ(420px)
                                    `,
                                    transformStyle: "preserve-3d",
                                    backfaceVisibility: "hidden",
                                }}
                            >
                                {/* PRODUCT IMAGE */}

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    draggable={false}
                                    className="
                                        h-full w-full
                                        object-cover
                                        grayscale
                                        transition-all
                                        duration-700
                                        hover:grayscale-0
                                    "
                                />

                                {/* IMAGE OVERLAY */}

                                <div className="
                                    pointer-events-none
                                    absolute inset-0
                                    bg-gradient-to-t
                                    from-black/80
                                    via-black/30
                                    to-black/10
                                " />

                                {/* PRODUCT NUMBER */}

                                <div className="
                                    absolute left-4 top-4
                                    text-[9px]
                                    tracking-[0.2em]
                                    text-white
                                ">
                                    0{product.id} / UNFRAME
                                </div>

                                {/* PRODUCT INFORMATION */}

                                <div className="
                                    absolute bottom-0
                                    left-0 w-full
                                    p-4 md:p-5
                                    text-white
                                ">
                                    <p className="
                                        mb-2 text-[8px]
                                        tracking-[0.2em]
                                        text-gray-300
                                    ">
                                        {product.category}
                                    </p>

                                    <h3 className="
                                        text-lg font-black
                                        uppercase leading-tight
                                        md:text-xl
                                    ">
                                        {product.name}
                                    </h3>

                                    <p className="
                                        mt-2 text-xs
                                        text-gray-300
                                    ">
                                        {formatPrice(product.price)}
                                    </p>

                                    {/* ORDER BUTTON */}

                                    <button
                                        onPointerDown={(e) => e.stopPropagation()}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            openProduct(product);
                                        }}
                                        className="
                                            mt-4 w-full
                                            bg-white py-3
                                            text-[9px]
                                            font-black
                                            tracking-[0.2em]
                                            text-black
                                            transition
                                            hover:bg-[#ff4b18]
                                            hover:text-white
                                        "
                                    >
                                        PESAN SEKARANG ↗
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* DRAG INSTRUCTION */}

                <div className="
                    pointer-events-none
                    absolute bottom-3
                    left-1/2
                    -translate-x-1/2
                    whitespace-nowrap
                    text-[9px]
                    tracking-[0.3em]
                    text-gray-500
                ">
                    DRAG TO ROTATE — CLICK TO FOCUS
                </div>
            </div>

            {/* FOOTER - TANPA GARIS PEMISAH */}

            <div className="
                relative z-10
                mt-5 flex flex-col
                justify-between gap-5
                md:flex-row md:items-end
            ">
                <p className="
                    max-w-sm text-[10px]
                    leading-relaxed
                    text-gray-500
                ">
                    THE SEASON'S RANGE SPANS FROM OUR CORE
                    SILHOUETTES TO EXPERIMENTAL DESIGNS.
                    CHOOSE YOUR ARMOR.
                </p>

                <p className="
                    text-[9px]
                    tracking-[0.25em]
                    text-gray-500
                ">
                    UNFRAME® — EST. 2026
                </p>
            </div>

            {/* PRODUCT DETAIL MODAL */}

            {selectedProduct && (
                <div
                    className={`
                        fixed inset-0 z-[100]
                        flex items-center
                        justify-center
                        bg-black/85
                        p-4 backdrop-blur-md
                        ${isClosing ? "modal-overlay-out" : "modal-overlay-in"}
                    `}
                    onClick={closeProduct}
                >
                    <div
                        className={`
                            relative grid
                            max-h-[90vh]
                            w-full max-w-4xl
                            overflow-y-auto
                            bg-[#f1f1f1]
                            text-black
                            md:grid-cols-2
                            ${isClosing ? "modal-panel-out" : "modal-panel-in"}
                        `}
                        onClick={(e) => e.stopPropagation()}
                        onAnimationEnd={handleModalAnimationEnd}
                    >
                        {/* CLOSE */}

                        <button
                            onClick={closeProduct}
                            className="
                                absolute right-5 top-3
                                z-20 text-3xl
                                font-light
                                transition
                                hover:rotate-90
                            "
                        >
                            ×
                        </button>

                        {/* IMAGE */}

                        <div className="
                            h-[300px]
                            bg-[#dedede]
                            md:h-full md:min-h-[550px]
                        ">
                            <img
                                src={selectedProduct.image}
                                alt={selectedProduct.name}
                                className="
                                    h-full w-full
                                    object-cover
                                "
                            />
                        </div>

                        {/* PRODUCT DETAIL */}

                        <div className="
                            flex flex-col
                            justify-center
                            p-6 md:p-10
                        ">
                            <p className="
                                mb-3 text-[9px]
                                tracking-[0.25em]
                                text-gray-500
                            ">
                                {selectedProduct.category}
                            </p>

                            <h3 className="
                                text-3xl font-black
                                uppercase tracking-tighter
                                md:text-4xl
                            ">
                                {selectedProduct.name}
                            </h3>

                            <p className="mt-4 text-lg font-medium">
                                {formatPrice(selectedProduct.price)}
                            </p>

                            {/* COLOR */}

                            <div className="mt-8">
                                <div className="mb-4 flex justify-between">
                                    <p className="
                                        text-xs font-bold
                                        uppercase tracking-wider
                                    ">
                                        Select Color
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        {selectedColor}
                                    </p>
                                </div>

                                <div className="flex gap-4">
                                    {selectedProduct.colors.map((color) => (
                                        <button
                                            key={color.name}
                                            onClick={() => setSelectedColor(color.name)}
                                            title={color.name}
                                            className={`
                                                flex h-10 w-10
                                                items-center justify-center
                                                rounded-full border
                                                transition-all duration-200
                                                ${
                                                    selectedColor === color.name
                                                        ? "scale-110 border-black ring-2 ring-black ring-offset-2"
                                                        : "border-gray-300 hover:scale-105 hover:border-gray-500"
                                                }
                                            `}
                                        >
                                            <span
                                                className="
                                                    h-7 w-7 rounded-full
                                                    border border-black/10
                                                "
                                                style={{
                                                    backgroundColor: color.hex,
                                                }}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* QUANTITY */}

                            <div className="mt-8">
                                <p className="
                                    mb-4 text-xs
                                    font-bold uppercase
                                    tracking-wider
                                ">
                                    Quantity
                                </p>

                                <div className="
                                    flex w-fit
                                    items-center
                                    border border-gray-300
                                ">
                                    <button
                                        onClick={() =>
                                            setQuantity(Math.max(1, quantity - 1))
                                        }
                                        className="px-5 py-3 hover:bg-gray-200"
                                    >
                                        −
                                    </button>

                                    <span className="min-w-10 text-center text-sm">
                                        {quantity}
                                    </span>

                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="px-5 py-3 hover:bg-gray-200"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* TOTAL */}

                            <div className="
                                mt-6 flex justify-between
                                border-t border-gray-300 pt-5
                            ">
                                <p className="
                                    text-xs uppercase
                                    tracking-wider text-gray-500
                                ">
                                    Total
                                </p>

                                <p className="text-sm font-bold">
                                    {formatPrice(
                                        selectedProduct.price * quantity
                                    )}
                                </p>
                            </div>

                            {/* WHATSAPP */}

                            <button
                                onClick={orderProduct}
                                className="
                                    mt-8 w-full
                                    bg-black py-4
                                    text-xs font-bold
                                    uppercase tracking-[0.2em]
                                    text-white
                                    transition hover:bg-[#ff4b18]
                                "
                            >
                                ORDER NOW ↗
                            </button>

                            <p className="
                                mt-4 text-center
                                text-[9px] tracking-wider
                                text-gray-500
                            ">
                                SELECT YOUR STYLE. WEAR YOUR IDENTITY.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}