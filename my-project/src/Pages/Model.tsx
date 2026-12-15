import { useRef, useState } from "react";
import type {
    PointerEvent as ReactPointerEvent,
    AnimationEvent as ReactAnimationEvent,
} from "react";
import Reveal from "../components/Reveal";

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

type Customer = { name: string; email: string; phone: string; address: string };
const emptyCustomer: Customer = { name: "", email: "", phone: "", address: "" };

export default function Model() {
    const [rotation, setRotation] = useState(0);

    const [selectedProduct, setSelectedProduct] =
        useState<(typeof products)[number] | null>(null);

    const [selectedColor, setSelectedColor] = useState("Black");
    const [quantity, setQuantity] = useState(1);
    const [isClosing, setIsClosing] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [customer, setCustomer] = useState<Customer>(emptyCustomer);
    const [orderStatus, setOrderStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [orderError, setOrderError] = useState("");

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
        setCustomer(emptyCustomer);
        setOrderStatus("idle");
        setOrderError("");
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

    // KIRIM ORDER KE BACKEND (SUPABASE)
    const orderProduct = async () => {
        if (!selectedProduct) return;
        if (!customer.name || !customer.phone || !customer.address || !customer.email) {
            setOrderError("Nama, email, no HP, dan alamat wajib diisi.");
            return;
        }
        setOrderError("");
        setOrderStatus("submitting");
        try {
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    productId: selectedProduct.id,
                    productName: selectedProduct.name,
                    color: selectedColor,
                    quantity,
                    total: selectedProduct.price * quantity,
                    customer,
                }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok) {
                throw new Error(data?.message || `Gagal mengirim pesanan (${res.status})`);
            }
            setOrderStatus("success");
        } catch (err) {
            setOrderStatus("error");
            setOrderError(err instanceof Error ? err.message : "Pesanan gagal dikirim. Coba lagi.");
        }
    };

    return (
        <section
            id="model"
            className="
                relative min-h-dvh
                overflow-hidden
                bg-[#080808]
                px-4 py-8
                pb-[calc(2rem+env(safe-area-inset-bottom))]
                text-white
                sm:px-5 sm:py-10
                md:px-12 md:py-12
            "
        >
            {/* HEADER */}

            <div className="relative z-10 flex items-start justify-between">
                <Reveal direction="left">
                    <div>
                        <p className="mb-3 text-[9px] tracking-[0.35em] text-gray-500">
                            UNFRAME® — WINTER COLLECTION
                        </p>

                        <h2 className="text-[clamp(2rem,9vw,3.75rem)] font-black uppercase leading-[0.9] tracking-tighter">
                            SHOP THE
                            <br />
                            ARMOR.
                        </h2>
                    </div>
                </Reveal>

                <Reveal direction="right" delay={150} className="hidden md:block">
                    <p className="text-right text-[9px] uppercase leading-relaxed tracking-[0.2em] text-gray-500">
                        Designed for the cold.
                        <br />
                        Built for every movement.
                        <br />
                        Wear your own identity.
                    </p>
                </Reveal>
            </div>

            {/* CIRCULAR SHOWCASE */}

            <div
                className="
                    relative mt-6
                    flex h-[440px]
                    w-full items-center
                    justify-center
                    overflow-hidden
                    cursor-grab
                    active:cursor-grabbing
                    select-none
                    sm:mt-8 sm:h-[500px]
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
                        h-[330px] w-[220px]
                        [--tz:280px]
                        sm:h-[360px] sm:w-[260px]
                        sm:[--tz:300px]
                        md:h-[460px] md:w-[320px]
                        md:[--tz:380px]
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
                                    h-[290px] w-[190px]
                                    -ml-[95px] -mt-[145px]
                                    overflow-hidden
                                    rounded-2xl
                                    bg-[#202020]
                                    sm:h-[330px] sm:w-[220px]
                                    sm:-ml-[110px] sm:-mt-[165px]
                                    md:h-[400px] md:w-[280px]
                                    md:-ml-[140px] md:-mt-[200px]
                                    cursor-pointer
                                "
                                style={{
                                    transform: `
                                        rotateY(${angle}deg)
                                        translateZ(var(--tz, 380px))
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
                                        PESAN SEKARANG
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
                            max-h-[92dvh]
                            w-full max-w-4xl
                            overflow-y-auto
                            overscroll-contain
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
                            aria-label="Tutup detail produk"
                            className="
                                absolute right-3 top-3
                                z-20 flex h-10 w-10
                                items-center justify-center
                                rounded-full bg-white/70
                                text-3xl font-light
                                backdrop-blur
                                transition
                                hover:rotate-90
                            "
                        >
                            ×
                        </button>

                        {/* IMAGE */}

                        <div className="
                            h-[220px]
                            bg-[#dedede]
                            sm:h-[280px]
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
                            p-5 sm:p-6 md:p-10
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

                            <div className="mt-6 sm:mt-8">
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

                            <div className="mt-6 sm:mt-8">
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

                            {/* DATA PEMESAN */}
                            <div className="mt-6 sm:mt-8 border-t border-gray-300 pt-5">
                                <p className="mb-4 text-xs font-bold uppercase tracking-wider">
                                    Data Pemesan
                                </p>
                                <div className="space-y-3">
                                    <input
                                        type="text"
                                        placeholder="Nama lengkap"
                                        value={customer.name}
                                        onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                                        className="w-full border border-gray-300 px-4 py-3 text-xs outline-none transition focus:border-black"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={customer.email}
                                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                                        className="w-full border border-gray-300 px-4 py-3 text-xs outline-none transition focus:border-black"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="No. HP"
                                        value={customer.phone}
                                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                                        className="w-full border border-gray-300 px-4 py-3 text-xs outline-none transition focus:border-black"
                                    />
                                    <textarea
                                        placeholder="Alamat lengkap"
                                        value={customer.address}
                                        onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                                        rows={3}
                                        className="w-full resize-none border border-gray-300 px-4 py-3 text-xs outline-none transition focus:border-black"
                                    />
                                </div>
                                {orderError && (
                                    <p className="mt-3 text-[10px] text-red-600">{orderError}</p>
                                )}
                                {orderStatus === "success" && (
                                    <p className="mt-3 text-[10px] font-semibold text-green-700">
                                        Pesanan berhasil dikirim. Kami akan menghubungi kamu.
                                    </p>
                                )}
                            </div>

                            <button
                                onClick={orderProduct}
                                disabled={orderStatus === "submitting" || orderStatus === "success"}
                                className="mt-6 w-full bg-black py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#ff4b18] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {orderStatus === "submitting" ? "MENGIRIM..." : orderStatus === "success" ? "PESANAN TERKIRIM" : "ORDER NOW"}
                            </button>

                            <p className="mt-4 text-center text-[9px] tracking-wider text-gray-500">
                                SELECT YOUR STYLE. WEAR YOUR IDENTITY.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}