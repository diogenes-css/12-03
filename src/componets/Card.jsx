import imag from 'asset'
export default function Card(props) {
    return (
      <div className="card" style="width: 18rem;">
  <img src={props.imag || ""} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-Nome">{props.Nome}</h5>
  </div>
</div>
    )
}