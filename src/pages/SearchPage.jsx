import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Search, Filter, MapPin, Bed, Bath, Home, Star } from 'lucide-react';
import { useListings } from '../hooks/useListings';

const SearchPage = () => {
  const [filters, setFilters] = useState({
    listingType: '',
    propertyCategory: '',
    location: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: ''
  });
  const [appliedFilters, setAppliedFilters] = useState({});
  
  const { listings, loading, hasMore, loadMore } = useListings(appliedFilters);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    setAppliedFilters({ ...filters });
  };

  const formatPrice = (price, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Search Properties</h1>
        <p className="text-gray-600">Find your perfect rental or purchase</p>
      </div>

      {/* Search Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Search Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Listing Type
              </label>
              <select
                value={filters.listingType}
                onChange={(e) => handleFilterChange('listingType', e.target.value)}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="">All Types</option>
                <option value="rent">For Rent</option>
                <option value="sale">For Sale</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Property Type
              </label>
              <select
                value={filters.propertyCategory}
                onChange={(e) => handleFilterChange('propertyCategory', e.target.value)}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="">All Properties</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <Input
                placeholder="Enter city or district"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bedrooms
              </label>
              <select
                value={filters.bedrooms}
                onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Min Price
              </label>
              <Input
                type="number"
                placeholder="Min price"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Price
              </label>
              <Input
                type="number"
                placeholder="Max price"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              />
            </div>

            <div className="md:col-span-2 flex items-end">
              <Button 
                onClick={applyFilters}
                className="w-full flex items-center justify-center space-x-2"
              >
                <Search className="h-4 w-4" />
                <span>Search Properties</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">
          {loading ? 'Searching...' : `${listings.length} Properties Found`}
        </h2>
      </div>

      {loading && listings.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Card key={item} className="animate-pulse">
              <div className="aspect-video bg-gray-200 rounded-t-lg"></div>
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                  <div className="h-8 bg-gray-200 rounded w-full"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : listings.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <Home className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Properties Found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search filters to find more properties.
            </p>
            <Button onClick={() => setAppliedFilters({})} variant="outline">
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => (
              <Link key={listing.id} to={`/property/${listing.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
                    {listing.coverPhoto || (listing.photos && listing.photos[0]) ? (
                      <img
                        src={listing.coverPhoto || listing.photos[0]}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <Home className="h-12 w-12" />
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="truncate">{listing.title}</span>
                      <span className="text-primary-600 whitespace-nowrap ml-2">
                        {formatPrice(listing.pricing?.basePrice, listing.pricing?.currency)}
                        {listing.listingType === 'rent' ? '/mo' : ''}
                      </span>
                    </CardTitle>
                    <CardDescription className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4 flex-shrink-0" />
                      <span className="truncate">
                        {listing.location?.district}, {listing.location?.city}
                      </span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      {listing.propertyOptions?.bedrooms && (
                        <div className="flex items-center space-x-1">
                          <Bed className="h-4 w-4" />
                          <span>
                            {listing.propertyOptions.bedrooms === '0' ? 'Studio' : `${listing.propertyOptions.bedrooms} bed${listing.propertyOptions.bedrooms !== '1' ? 's' : ''}`}
                          </span>
                        </div>
                      )}
                      {listing.propertyOptions?.bathrooms && (
                        <div className="flex items-center space-x-1">
                          <Bath className="h-4 w-4" />
                          <span>{listing.propertyOptions.bathrooms} bath{listing.propertyOptions.bathrooms !== '1' ? 's' : ''}</span>
                        </div>
                      )}
                      {listing.propertyOptions?.area && (
                        <div className="flex items-center space-x-1">
                          <Home className="h-4 w-4" />
                          <span>{listing.propertyOptions.area} sqft</span>
                        </div>
                      )}
                    </div>
                    
                    {listing.rating > 0 && (
                      <div className="flex items-center space-x-1 text-sm text-gray-600 mb-3">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{listing.rating}</span>
                        <span>({listing.reviewsCount} reviews)</span>
                      </div>
                    )}
                    
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {listing.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 capitalize">
                        {listing.listingType} • {listing.propertyCategory}
                      </span>
                      <span className="text-xs text-gray-500">
                        {listing.propertyOptions?.furnishing && (
                          <span className="capitalize">{listing.propertyOptions.furnishing.replace('_', ' ')}</span>
                        )}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="mt-8 text-center">
              <Button 
                onClick={loadMore}
                disabled={loading}
                variant="outline"
                className="px-8"
              >
                {loading ? 'Loading...' : 'Load More Properties'}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchPage;
