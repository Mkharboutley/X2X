import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Search, MapPin, Home, DollarSign, ChevronDown } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { useLanguage } from "../contexts/LanguageContext";

const SearchBar = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const navigate = useNavigate();
  
  const [location, setLocation] = useState("");
  const [listingType, setListingType] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [subCategory, setSubCategory] = useState("");
  
  // Dropdown states
  const [showListingDropdown, setShowListingDropdown] = useState(false);
  const [showPropertyDropdown, setShowPropertyDropdown] = useState(false);
  const [showSubCategoryDropdown, setShowSubCategoryDropdown] = useState(false);

  // Reset dependent fields when parent changes
  const handleListingTypeChange = (value) => {
    setListingType(value);
    setPropertyType("");
    setSubCategory("");
    setShowListingDropdown(false);
  };

  const handlePropertyTypeChange = (value) => {
    setPropertyType(value);
    setSubCategory("");
    setShowPropertyDropdown(false);
  };

  const handleSubCategoryChange = (value) => {
    setSubCategory(value);
    setShowSubCategoryDropdown(false);
  };

  // Get subcategories based on listing type and property type
  const getSubCategories = () => {
    if (!listingType || !propertyType) return [];
    
    if (listingType === "sale") {
      if (propertyType === "residential") {
        return [
          { value: "flat", label: "Flat" },
          { value: "villa", label: "Villa" },
          { value: "farm", label: "Farm" },
          { value: "folklore_house", label: "Folklore House" },
          { value: "other", label: "Other" }
        ];
      } else if (propertyType === "commercial") {
        return [
          { value: "office", label: "Office" },
          { value: "shop", label: "Shop" },
          { value: "warehouse", label: "Warehouse" },
          { value: "showroom", label: "Showroom" },
          { value: "factory", label: "Factory" },
          { value: "commercial_land", label: "Land" },
          { value: "workshop", label: "Workshop" },
          { value: "other", label: "Other" }
        ];
      }
    } else if (listingType === "rent") {
      if (propertyType === "residential") {
        return [
          { value: "flat", label: "Flat" },
          { value: "villa", label: "Villa" },
          { value: "room", label: "Room" },
          { value: "motel_room", label: "Motel" },
          { value: "farm", label: "Farm" },
          { value: "hotel_room", label: "Hotel" },
          { value: "folklore_house", label: "Folklore" },
          { value: "ballroom", label: "Ballroom" },
          { value: "other", label: "Other" }
        ];
      } else if (propertyType === "commercial") {
        return [
          { value: "office", label: "Office" },
          { value: "shop", label: "Shop" },
          { value: "warehouse", label: "Warehouse" },
          { value: "showroom", label: "Showroom" },
          { value: "workshop", label: "Workshop" },
          { value: "other", label: "Other" }
        ];
      }
    }
    return [];
  };

  const handleSearch = () => {
    // Build search parameters
    const searchParams = new URLSearchParams();
    
    if (location) searchParams.set("location", location);
    if (propertyType) searchParams.set("propertyType", propertyType);
    if (listingType) searchParams.set("listingType", listingType);
    if (subCategory) searchParams.set("subCategory", subCategory);
    
    // Navigate to map search page for location-based searches
    if (location) {
      navigate(`/map-search?${searchParams.toString()}`);
    } else {
      navigate(`/search?${searchParams.toString()}`);
    }
  };

  return (
    <div className={`w-full max-w-4xl mx-auto p-6 bg-gray-800/70 backdrop-blur-md shadow-lg rounded-3xl border ${isRTL ? 'text-arabic' : ''}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Listing Type Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowListingDropdown(!showListingDropdown)}
            className="flex h-10 w-full items-center justify-between rounded-2xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
              <DollarSign className={`h-4 w-4 text-muted-foreground ${isRTL ? 'ml-2' : 'mr-2'}`} />
              <span className="block truncate">{listingType === 'sale' ? 'For Sale' : listingType === 'rent' ? 'For Rent' : 'For Sale/Rent'}</span>
            </div>
            <ChevronDown className="h-4 w-4 opacity-50" />
          </button>
          {showListingDropdown && (
            <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-white text-gray-900 shadow-lg">
              <div
                onClick={() => handleListingTypeChange('sale')}
                className="relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none hover:bg-gray-100"
              >
                For Sale
              </div>
              <div
                onClick={() => handleListingTypeChange('rent')}
                className="relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none hover:bg-gray-100"
              >
                For Rent
              </div>
            </div>
          )}
        </div>

        {/* Property Type Dropdown */}
        <div className="relative">
          <button
            onClick={() => listingType && setShowPropertyDropdown(!showPropertyDropdown)}
            disabled={!listingType}
            className="flex h-10 w-full items-center justify-between rounded-2xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Home className={`h-4 w-4 text-muted-foreground ${isRTL ? 'ml-2' : 'mr-2'}`} />
              <span className="block truncate">{propertyType === 'residential' ? 'Residential' : propertyType === 'commercial' ? 'Commercial' : 'Property Type'}</span>
            </div>
            <ChevronDown className="h-4 w-4 opacity-50" />
          </button>
          {showPropertyDropdown && listingType && (
            <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-white text-gray-900 shadow-lg">
              <div
                onClick={() => handlePropertyTypeChange('residential')}
                className="relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none hover:bg-gray-100"
              >
                Residential
              </div>
              <div
                onClick={() => handlePropertyTypeChange('commercial')}
                className="relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none hover:bg-gray-100"
              >
                Commercial
              </div>
            </div>
          )}
        </div>

        {/* Sub Category Dropdown */}
        {listingType && propertyType && getSubCategories().length > 0 && (
          <div className="relative">
            <button
              onClick={() => setShowSubCategoryDropdown(!showSubCategoryDropdown)}
              className="flex h-10 w-full items-center justify-between rounded-2xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Home className={`h-4 w-4 text-muted-foreground ${isRTL ? 'ml-2' : 'mr-2'}`} />
                <span className="block truncate">{subCategory ? getSubCategories().find(cat => cat.value === subCategory)?.label : 'Sub Category'}</span>
              </div>
              <ChevronDown className="h-4 w-4 opacity-50" />
            </button>
            {showSubCategoryDropdown && (
              <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-white text-gray-900 shadow-lg max-h-60 overflow-y-auto">
                {getSubCategories().map((category) => (
                  <div
                    key={category.value}
                    onClick={() => handleSubCategoryChange(category.value)}
                    className="relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none hover:bg-gray-100"
                  >
                    {category.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Location Input */}
        <div className="relative">
          <MapPin className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground ${isRTL ? 'right-3' : 'left-3'}`} />
          <Input
            placeholder={t('searchPlaceholder')}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={`rounded-2xl ${isRTL ? 'pr-10 text-right' : 'pl-10'}`}
            dir={isRTL ? 'rtl' : 'ltr'}
          />
        </div>

        {/* Search Button */}
        <Button onClick={handleSearch} className={`w-full rounded-2xl ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Search className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
          {t('searchButton')}
        </Button>
      </div>
    </div>
  );
};

export default SearchBar;
