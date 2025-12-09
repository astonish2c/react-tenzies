export default function Die(props) {
  const style = {
    backgroundColor: (props.isHeld ? "#59e391" : "#f3f3f3")
  }
  return <button type="button" style={style} onClick={() => props.hold(props.id)}>
    <img src={props.imageUrl} alt="" style={{ width: "100%", height: "100%" }} />
  </button>

}