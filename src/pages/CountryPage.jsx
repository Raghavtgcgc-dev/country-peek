import {
  useParams,
  useNavigate,
} from 'react-router-dom'

import useCountry from '../hooks/useCountry'

function CountryPage() {
  const { code } = useParams()

  const navigate = useNavigate()

  const {
    country,
    loading,
    error,
  } = useCountry(code)

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (!country) {
    return null
  }

  return (
    <div className="country-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        Back
      </button>

      <h1>{country.name.common}</h1>

      <img
        src={country.flags.svg}
        alt={country.name.common}
        width="300"
      />

      <p>
        Population:{' '}
        {country.population.toLocaleString()}
      </p>

      <p>Region: {country.region}</p>

      <p>
        Capital:{' '}
        {country.capital?.[0] || 'N/A'}
      </p>
    </div>
  )
}

export default CountryPage