import { create } from "zustand";
import { socket } from "../services/socket";

type Player = {
    id: string;
    name: string;
    lives: number;
};

type GameState = {
    roomId: string | null;
    me: string;
    players: Player[];
    currentTurnIndex: number;
    requiredLetter: string;
    timeLeft: number;
    connected: boolean;
    isGameStarted: boolean;
    toastMessage: string | null; // [NEW] For web-compatible error toasts

    connect: () => void;
    startGame: () => void;
    submitMovie: (movie: string) => void;
    createRoom: (roomId: string, name: string) => void;
    joinRoom: (roomId: string, name: string) => void;
    setToast: (msg: string | null) => void; // [NEW]
};

let listenersRegistered = false;

export const useGameStore = create<GameState>((set, get) => ({
    roomId: null,
    me: "",
    players: [],
    currentTurnIndex: 0,
    requiredLetter: "A",
    timeLeft: 20,
    connected: false,
    isGameStarted: false,
    toastMessage: null, // [NEW]

    connect: () => {
        if (!socket.connected) {
            socket.connect();
        }

        // [NEW] Set me immediately if connected, or wait for connect event
        if (socket.id) {
            set({ me: socket.id, connected: true });
        }
        socket.on("connect", () => {
            set({ me: socket.id || "", connected: true });
        });
        socket.on("disconnect", () => {
            console.log("🔌 Disconnected from server");
            set({ connected: false });
        });

        socket.on("connect_error", (err) => {
            console.log("❌ Connection Error:", err.message);
            set({ connected: false });
        });


        if (listenersRegistered) return;
        listenersRegistered = true;

        console.log("🔌 Registering socket listeners");

        socket.on("ROOM_UPDATE", (room) => {
            console.log("📦 ROOM_UPDATE", room.id);
            set({
                players: room.players,
                currentTurnIndex: room.currentTurn,
                requiredLetter: room.requiredLetter,
                timeLeft: room.timer,
                isGameStarted: room.isGameStarted, // [NEW] Sync game start state
            });
        });

        socket.on("TURN_START", (room) => {
            set({
                players: room.players,
                currentTurnIndex: room.currentTurn,
                requiredLetter: room.requiredLetter,
                timeLeft: room.timer,
                isGameStarted: true,
            });
        });


        socket.on("TIMER_TICK", ({ timeLeft }) => {
            console.log("⏱️ TIMER_TICK received:", timeLeft);
            set({ timeLeft });
        });

        socket.on("INVALID_MOVIE", ({ reason }) => {
            set({ toastMessage: reason });
            setTimeout(() => set({ toastMessage: null }), 3000);
        });

        socket.on("ROOM_JOIN_ERROR", ({ reason }) => {
            set({ toastMessage: `Join Error: ${reason}`, roomId: null });
            setTimeout(() => set({ toastMessage: null }), 3000);
        });

    },

    setToast: (msg) => set({ toastMessage: msg }),


    createRoom: (roomId: string, name: string) => {
        console.log("🏠 Creating room:", roomId);

        // [NEW] Ensure connection
        const { connect } = get();
        connect();

        set({ roomId });

        socket.emit("CREATE_ROOM", { roomId, name });
    },

    joinRoom: (roomId: string, name: string) => {
        console.log("🤝 Joining room:", roomId);

        // [NEW] Ensure connection
        const { connect } = get();
        connect();

        set({ roomId });

        socket.emit("JOIN_ROOM", { roomId, name });
    },


    startGame: () => {
        const { roomId } = get();
        if (!roomId) {
            console.log("❌ No roomId, cannot start game");
            return;
        }

        console.log("🚀 Emitting START_GAME for room:", roomId);
        socket.emit("START_GAME", { roomId });
    },

    submitMovie: (movie) => {
        const { roomId } = get();
        if (!roomId) return;

        socket.emit("SUBMIT_MOVIE", { roomId, movie });
    },
}));
