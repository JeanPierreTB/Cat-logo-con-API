export interface SearchProps {
  debouncedSearch:string;
  setDebouncedSearch: React.Dispatch<React.SetStateAction<string>>
  setLoading: React.Dispatch<React.SetStateAction<boolean>>
}