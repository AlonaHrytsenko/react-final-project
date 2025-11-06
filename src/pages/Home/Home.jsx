import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getCategories } from '../../store/categoriesSlice'
import { fetchAllProducts } from '../../store/productsSlice'
import { Link, useNavigate } from 'react-router-dom'
import styles from './Home.module.css'
import { Button } from '../../components/UI/Button'
import { CategoryCard } from '../../components/CategoryCard/CategoryCard'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { DiscountBanner } from '../../components/DiscountBanner/DiscountBanner'

export const Home = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {
    categories,
    status: catStatus,
    error: catError,
  } = useSelector((state) => state.categories)
  const {
    products,
    status: prodStatus,
    error: prodError,
  } = useSelector((state) => state.products)

  useEffect(() => {
    dispatch(getCategories())
    dispatch(fetchAllProducts())
  }, [dispatch])

  const discounted = products.filter((p) => p.discont_price)

  return (
    <div className={styles.main}>
      <section className={styles.banner}>
        <h1
          style={{
            color: '#fff',
            fontSize: '6em',
            fontWeight: 700,
          }}
        >
          Amazing Discounts <br /> on Pets Products!
        </h1>
        <Link to="/sale">
          <Button name={'Check out'} />
        </Link>
      </section>

      {/* Категории */}
      <section className="container">
        <div className={styles.Header}>
          <h1>Categories</h1>
          <span className={styles.divider}></span>
          <button
            className={styles.categoriesButton}
            onClick={() => navigate('/categories')}
          >
            All categories
          </button>
        </div>
        {catStatus === 'loading' && <p>Loading categories...</p>}
        {catStatus === 'failed' && (
          <p style={{ color: 'red' }}>Error: {catError}</p>
        )}

        <div className={styles.grid}>
          {categories.slice(0, 4).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Скидочный баннер */}
      <section className="container">
        <DiscountBanner />
      </section>

      {/* Скидочные товары */}
      <section className="container">
        <div className={styles.Header}>
          <h1>Sale</h1>
          <span className={styles.divider}></span>
          <button
            className={styles.categoriesButton}
            onClick={() => navigate('/sale')}
          >
            All sales
          </button>
        </div>
        {prodStatus === 'loading' && <p>Loading products...</p>}
        {prodStatus === 'failed' && (
          <p style={{ color: 'red' }}>Error: {prodError}</p>
        )}
        <div className={styles.grid}>
          {discounted.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
