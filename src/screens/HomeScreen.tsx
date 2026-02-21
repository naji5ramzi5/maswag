import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import Banner from '../components/Banner';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';

export default function HomeScreen() {
  return (
    <div className="px-5 pt-6 space-y-7 pb-8">
      <Header />
      <div onClick={() => document.dispatchEvent(new CustomEvent('navigate', { detail: 'search' }))}>
        <SearchBar />
      </div>
      <Banner />
      <Categories />
      <ProductGrid title="عروض اليوم" />
    </div>
  );
}
