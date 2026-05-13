// src/pages/Favourites.jsx

import { Link } from 'react-router-dom'

import { useFavourites } from '../context/FavouritesContext'

import CountryCard from '../components/CountryCard'

function Favourites() {
  const { favourites } =
    useFavourites()

  if (favourites.length === 0) {
    return (
      <div className="page">
        <h2>
          No favourites saved yet.
        </h2>

        <p>
          Start exploring and save
          your favourite countries.
        </p>

        <Link to="/">
          Go Back Home
        </Link>
      </div>
    )
  }

  return (
    <div className="home">
      <h2
        style={{
          marginBottom: '2rem',
        }}
      >
        Your Favourite Countries
      </h2>

      <div className="cards-grid">
        {favourites.map(
          (country) => (
            <CountryCard
              key={country.cca3}
              country={country}
            />
          )
        )}
      </div>
    </div>
  )
}

export default Favourites