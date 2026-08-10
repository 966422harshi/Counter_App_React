function Buttons(props){
  return (
       <>
       <div className="d-flex justify-content-center gap-2 mt-4">
       <button className="btn btn-outline-dark" onClick={() => props.setCountProp(props.countVal-1)}>-</button>
       <button className="btn btn-primary" onClick={() => props.setCountProp(0)}>Reset</button>
       <button className="btn btn-outline-dark" onClick={() => props.setCountProp(props.countVal+1)}>+</button>
       </div>
       </>
  );
}

export default Buttons;