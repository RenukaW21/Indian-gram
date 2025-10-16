import { useState } from "react";
import { Search, X } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const recentSearches = [
  { id: 1, username: "travel_india", avatar: "" },
  { id: 2, username: "mumbai_food", avatar: "" },
  { id: 3, username: "art_culture", avatar: "" },
];

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const [searches, setSearches] = useState(recentSearches);

  const clearSearch = (id: number) => {
    setSearches(searches.filter((s) => s.id !== id));
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Recent">
          {searches.map((search) => (
            <CommandItem key={search.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-secondary" />
                <span>{search.username}</span>
              </div>
              <button
                onClick={() => clearSearch(search.id)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default SearchDialog;
