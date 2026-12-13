import { useEffect, useState } from 'react'
import QueryControls from '../components/QueryControls'
import StatusMessage from '../components/StatusMessage'
import CryptoList from '../components/CryptoList'
import { fetchCryptos } from '../services/cryptoService'
import { useFavoritesStore } from '../store/favoritesStore'
import type { Crypto } from '../types/crypto'
import type { Currency } from '../types/api'

function HomePage() {
  const [cryptos, setCryptos] = useState<Crypto[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [submittedSearch, setSubmittedSearch] = useState('')
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('usd')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const favoriteIds = useFavoritesStore(
    (state) => state.favoriteIds,
  )

  const [status, setStatus] = useState<
    'initial' | 'loading' | 'success' | 'empty' | 'error'
  >('initial')

  const [errorMessage, setErrorMessage] = useState('')
  const [requestKey, setRequestKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCryptos() {
      setStatus('loading')
      setErrorMessage('')

      try {
        const result = await fetchCryptos(
          selectedCurrency,
          controller.signal,
        )

        setCryptos(result)
        setStatus(result.length > 0 ? 'success' : 'empty')
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Ocurrió un error inesperado al consultar las cotizaciones.',
        )

        setStatus('error')
      }
    }

    loadCryptos()

    return () => {
      controller.abort()
    }
  }, [selectedCurrency, requestKey])

  const handleSearch = () => {
    setSubmittedSearch(searchTerm.trim())
    setRequestKey((previous) => previous + 1)
  }

  const handleRetry = () => {
    setRequestKey((previous) => previous + 1)
  }

  const filteredCryptos = cryptos.filter((crypto) => {
    const matchesSearch = crypto.name
      .toLowerCase()
      .includes(submittedSearch.toLowerCase())

    const matchesFavorites =
      !onlyFavorites || favoriteIds.includes(crypto.id)

    return matchesSearch && matchesFavorites
  })

  const getStatusProps = (): {
    type: 'loading' | 'error' | 'success' | 'empty'
    message: string
  } | null => {
    if (status === 'loading') {
      return {
        type: 'loading',
        message: 'Consultando cotizaciones...',
      }
    }

    if (status === 'error') {
      return {
        type: 'error',
        message: errorMessage,
      }
    }

    if (
      status === 'empty' ||
      (status === 'success' && filteredCryptos.length === 0)
    ) {
      return {
        type: 'empty',
        message: 'No se encontraron criptomonedas con esos criterios.',
      }
    }

    if (status === 'success') {
      return {
        type: 'success',
        message: `Se encontraron ${filteredCryptos.length} criptomonedas.`,
      }
    }

    return null
  }

  const statusProps = getStatusProps()

  return (
    <main className="container">
      <section className="hero-section">
        <h1>Explorá el mercado de criptomonedas</h1>
        <p>
          Consultá las cotizaciones de Bitcoin, Ethereum y Solana
          en tiempo real, según la moneda seleccionada.
        </p>
      </section>

      <QueryControls
        searchTerm={searchTerm}
        selectedCurrency={selectedCurrency}
        onlyFavorites={onlyFavorites}
        onSearchChange={setSearchTerm}
        onCurrencyChange={setSelectedCurrency}
        onFavoritesChange={setOnlyFavorites}
        onSearch={handleSearch}
      />

      <section className="results-section">
        {statusProps && (
          <StatusMessage
            type={statusProps.type}
            message={statusProps.message}
            onRetry={statusProps.type === 'error' ? handleRetry : undefined}
          />
        )}

        {status === 'success' && filteredCryptos.length > 0 && (
          <CryptoList
            cryptos={filteredCryptos}
            currency={selectedCurrency}
          />
        )}
      </section>
    </main>
  )
}

export default HomePage
