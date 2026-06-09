import './index.css'

const CardItem = props => {
  const {item} = props
  const {title, description, imgUrl, className} = item
  return (
    <li className={`${className} item-container`}>
      <h1 className="title">{title}</h1>
      <p className="description">{description}</p>
      <div className="image-container">
        <img src={imgUrl} className="image" alt={title} />
      </div>
    </li>
  )
}

export default CardItem
