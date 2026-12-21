import loading from "../../assets/loading-gif.mp4"

function Loading() {
  return (
    <div className="min-h-screen w-screen bg-black flex justify-center items-center "
    >

        <div className="h-90 w-90 flex items-center jus"> <video className="w-full h-full" src={loading}

        autoPlay
        muted
        playsInline></video> </div>
    </div>
  )
}

export default Loading