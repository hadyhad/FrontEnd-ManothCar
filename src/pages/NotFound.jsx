import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

export default function NotFound() {
  return (
    <div className="container not-found">
      <span className="eyebrow">ERREUR 404</span>
      <h1>Cette route n'existe pas.</h1>
      <Link to="/" className="btn btn-gold">
        Retour à l'accueil <ArrowRight />
      </Link>
    </div>
  )
}


