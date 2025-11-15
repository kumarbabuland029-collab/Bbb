import React, { useState, useMemo } from 'react';
import { Container } from '../components/Container';
import { PostCard } from '../components/PostCard';
import { MOCK_POSTS } from '../constants';
import { Post } from '../types';

const allContinents = [...new Set(MOCK_POSTS.map(p => p.continent))];
const allTravelTypes = [...new Set(MOCK_POSTS.map(p => p.travelType))];

const DestinationsPage: React.FC = () => {
    const [selectedContinent, setSelectedContinent] = useState<string>('All');
    const [selectedTravelType, setSelectedTravelType] = useState<string>('All');

    const filteredPosts = useMemo(() => {
        return MOCK_POSTS.filter(post => {
            const continentMatch = selectedContinent === 'All' || post.continent === selectedContinent;
            const travelTypeMatch = selectedTravelType === 'All' || post.travelType === selectedTravelType;
            return continentMatch && travelTypeMatch;
        });
    }, [selectedContinent, selectedTravelType]);

    // FIX: Using a type alias for props instead of an inline type.
    // This is a common pattern for typing component props and it resolves
    // an issue where TypeScript would otherwise complain about the special 'key' prop
    // not being defined in the component's props.
    type FilterButtonProps = {
        label: string;
        value: string;
        selectedValue: string;
        setter: React.Dispatch<React.SetStateAction<string>>;
    };

    const FilterButton = ({ label, value, selectedValue, setter }: FilterButtonProps) => (
        <button
            onClick={() => setter(value)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${selectedValue === value ? 'bg-primary text-white' : 'bg-white text-textDark hover:bg-gray-100'}`}
        >
            {label}
        </button>
    );

    return (
        <Container className="py-12 md:py-16">
            <div className="text-center">
                <h1 className="text-5xl font-serif font-bold">Destinations</h1>
                <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">Filter through our adventures to find the perfect inspiration for your next trip.</p>
            </div>
            
            {/* Filters */}
            <div className="mt-12 space-y-6">
                <div className="flex flex-wrap justify-center gap-2 md:gap-4">
                    <FilterButton label="All Continents" value="All" selectedValue={selectedContinent} setter={setSelectedContinent} />
                    {allContinents.map(c => <FilterButton key={c} label={c} value={c} selectedValue={selectedContinent} setter={setSelectedContinent} />)}
                </div>
                 <div className="flex flex-wrap justify-center gap-2 md:gap-4">
                    <FilterButton label="All Travel Types" value="All" selectedValue={selectedTravelType} setter={setSelectedTravelType} />
                    {allTravelTypes.map(t => <FilterButton key={t} label={t} value={t} selectedValue={selectedTravelType} setter={setSelectedTravelType} />)}
                </div>
            </div>

            {/* Posts Grid */}
            <div className="mt-16">
                {filteredPosts.length > 0 ? (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {filteredPosts.map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <h3 className="text-2xl font-bold">No posts found</h3>
                        <p className="text-gray-600 mt-2">Try adjusting your filters.</p>
                    </div>
                )}
            </div>
        </Container>
    );
};

export default DestinationsPage;