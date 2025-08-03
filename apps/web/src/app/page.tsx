import Whiteboard from "../components/whiteboard";
import Chat from "../components/Chat";

export default function Home() {
  return (
    <div className="flex justify-center items-start gap-8 p-5 h-screen bg-gray-50 box-border">
      {/* Whiteboard Section */}
      <div className="flex-2 flex justify-center items-center bg-white border-2 border-gray-300 rounded-xl p-4 shadow-lg">
        <Whiteboard />
      </div>

      {/* Chat Section */}
      <div className="flex-1 flex flex-col bg-white border-2 border-gray-300 rounded-xl p-4 shadow-lg max-h-[90vh] overflow-hidden">
        <Chat />
      </div>
    </div>
  );
}
