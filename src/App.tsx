import { MediasfuGeneric } from "mediasfu-reactjs";
import "mediasfu-reactjs/dist/main.css";

export default function App() {
  

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <MediasfuGeneric
        connectMediaSFU={true}
      />
    </div>
  );
}