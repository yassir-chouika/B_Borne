import { SectionTitle } from '../UI/SectionTitle'
import { CharacterCard } from '../UI/CharacterCard'
import { charactersData } from '../../assets/data/characters'

export const Characters = () => {
  return (
    <section id="characters" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="NOTABLE CHARACTERS" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {charactersData.map(character => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </div>
    </section>
  )
}