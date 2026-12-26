export interface Trip {
  id: number;
  slug: string;
  name: string;
  region: string;
  price: number;
  duration: string;
  description: string;
  imageUrl: string;
}

export interface RegionFilterProps{
  selectedRegion: string;
  onRegionChange: (region:string) =>void
}

export interface SortButtonProps {
  onSort: () => void;
}