import type { PageBlock } from './types'

type Person = {
  name: string
  role: string
  photo?: string
  details: { label: string; value: string }[]
}

const p = (
  name: string,
  role: string,
  details: Record<string, string>,
  photo?: string,
): Person => ({
  name,
  role,
  photo,
  details: Object.entries(details).map(([label, value]) => ({ label, value })),
})

export const MANAGEMENT: Person[] = [
  p(
    'Tom Milner',
    'Unit Manager',
    {
      Likes: 'Football, Rugby, TV, Music',
      'Favourite film': 'Harry Potter series',
      'Favourite book': 'Left Hand of God',
    },
    'media/image32-photo.jpeg',
  ),
  p(
    'Claire Butler',
    'Deputy Manager',
    {
      'Hobbies / interests': 'Horses, being at the stables, eating out',
      'Favourite film': 'Pretty Woman',
      'Top tip in life': 'Treat others how you wish to be treated',
    },
    'media/image33-photo.jpeg',
  ),
]

export const NURSES: Person[] = [
  p(
    'Abigail Christian',
    'Staff Nurse',
    {
      Likes: 'Books, video games, Marvel movies',
      Dislikes: 'Sprouts, sports',
      'Favourite book': 'All The Bright Places',
    },
    'media/image35-photo.jpeg',
  ),
  p(
    'Stephenie Glossop',
    'Staff Nurse',
    {
      'Hobbies / interests': 'Walking, spending time with friends',
      'Favourite music': 'RnB',
      'Top tip in life': 'Look for the good in every situation',
    },
    'media/image34-photo.jpeg',
  ),
  p(
    'Chloe Hattersley',
    'Staff Nurse',
    {
      Likes: 'Time with family, holidays',
      Dislikes: 'Salad, cats',
      'Favourite film': 'Pretty Woman, Mamma Mia',
    },
    'media/image36-photo.jpeg',
  ),
  p(
    'Lesley Hopkin',
    'Staff Nurse',
    {
      'Hobbies / interests': 'Listening to music, making jewellery',
      'Favourite film': 'Love Actually',
      'Favourite music': "1980's",
    },
    'media/image37-photo.jpeg',
  ),
  p(
    'Milton Juma',
    'Staff Nurse',
    {
      Likes: 'Watching sports, reading',
      Dislikes: 'Cooking',
      'Favourite TV': 'Documentaries',
    },
    'media/image38-photo.jpeg',
  ),
  p(
    'Stephen Mbu',
    'Staff Nurse',
    {
      Likes: 'Family time, holidays, good food',
      Dislikes: 'Cold weather',
      'Favourite book': 'Gospel',
    },
    'media/image39-photo.jpeg',
  ),
  p(
    'Abioye Oyeyemi',
    'Staff Nurse',
    {
      'Hobbies / interests': 'Documentaries, reading, travelling',
      Dislikes: 'Noise, chaos',
      'Favourite book': 'Any good biography',
    },
    'media/image40-photo.jpeg',
  ),
  p(
    'Elizabeth Patel',
    'Staff Nurse',
    {
      Likes: 'Friends & family, holidays',
      'Hobbies / interests': 'Reading, knitting, crocheting',
      'Favourite book': 'The Hobbit',
    },
    'media/image41-photo.jpeg',
  ),
  p(
    'Jaqueline Redhead',
    'Staff Nurse',
    {
      Dislikes: 'Tomatoes, bees',
      'Hobbies / interests': 'Motocross track',
      'Favourite film': 'Beauty & The Beast (all versions)',
    },
    'media/image42-photo.jpeg',
  ),
  p(
    'Varria Russell-White',
    'Staff Nurse',
    {
      'Hobbies / interests': 'Writing poetry, being active',
      'Favourite film': 'Legally Blonde',
      'Favourite quote': 'Life is short, so live your best life',
    },
    'media/image43-photo.jpeg',
  ),
  p(
    'Lilian Nwogu',
    'Staff Nurse',
    {
      Likes: 'Time with family, watching movies',
      Dislikes: 'Egg',
      'Favourite film': 'Comedy and action films',
    },
    'media/image44-photo.jpeg',
  ),
]

export const SUPPORT_WORKERS: Person[] = [
  p(
    'Adeola Agboola',
    'Support Worker',
    {
      'Hobbies / interests': 'Watching movies, hanging out with family',
      'Favourite music': 'Inspirational songs',
      'Top tip in life': 'Slow & steady wins the race',
    },
    'media/image46-photo.jpeg',
  ),
  p(
    'Oyewole Akinyemi',
    'Support Worker',
    {
      Likes: 'Good food, visiting nature parks',
      'Favourite music': 'Jazz, Dancehall, RnB',
      'Favourite quote': "If at first you don't succeed, try, try again",
    },
    'media/image45-photo.jpeg',
  ),
  p(
    'Leila Brammer',
    'Support Worker',
    {
      Dislikes: 'Avocados',
      'Hobbies / interests': 'Photography, going to the gym',
      'Favourite quote': "It doesn't cost anything to be kind",
    },
    'media/image47-photo.jpeg',
  ),
  p(
    'Marcia Brissett',
    'Support Worker',
    {
      Dislikes: 'Bananas, most yellow food',
      'Hobbies / interests': 'Making cards, baking, crocheting',
      'Favourite film': 'Star Wars, Matrix, Green Mile',
    },
    'media/image48-photo.jpeg',
  ),
  p(
    'Susan Howe',
    'Support Worker',
    {
      Likes: 'Socialising, karaoke, movies',
      'Favourite music': '1980s',
      'Favourite quote': 'It is, what it is',
    },
    'media/image49-photo.jpeg',
  ),
  p(
    'Ambereen Hussain',
    'Support Worker',
    {
      'Hobbies / interests': 'Skiing, long walks, safari parks',
      'Favourite book': 'The Power of Letting Go',
      'Top tip in life': 'Pray, learn, practice, work, inspire, smile',
    },
    'media/image50-photo.jpeg',
  ),
  p(
    'Stephen Ogbonna',
    'Support Worker',
    {
      Dislikes: 'Pineapple on pizza',
      'Hobbies / interests': 'Theatre stage plays, reading',
      'Top tip in life': 'Learn how to collaborate with people',
    },
    'media/image51-photo.jpeg',
  ),
  p(
    'Adekunle Ogunsanya',
    'Support Worker',
    {
      Likes: 'Delicious food',
      Dislikes: 'Being stuck in traffic',
      'Favourite book': 'Gifted Hands by Ben Carson',
    },
    'media/image52-photo.jpeg',
  ),
  p(
    'Temitope Ojobo',
    'Support Worker',
    {
      Likes: 'Food, comedy shows, have a good laugh',
      'Favourite film': 'Pretty Woman',
      'Favourite book': 'The Pelican Brief',
    },
    'media/image54-photo.jpeg',
  ),
  p(
    'Sarah Parr',
    'Support Worker',
    {
      Likes: 'Walking, cooking, time with family, films',
      Dislikes: 'Cats, snakes',
      'Favourite music': '1980s',
    },
    'media/image53-photo.jpeg',
  ),
  p(
    'Maria Rassetta',
    'Support Worker',
    {
      'Hobbies / interests': 'Days out with family/friends, exercise',
      'Favourite film': 'All Disney movies',
      'Favourite quote': 'Peace begins with a smile',
    },
    'media/image56-photo.jpeg',
  ),
  p(
    'Kelly Wright',
    'Support Worker',
    {
      'Hobbies / interests': 'Swimming, gym, cinema, walking dog',
      'Favourite book': 'Anything by Martina Cole, autobiography',
      'Favourite quote': 'In a world you can be anything, be kind',
    },
    'media/image55-photo.jpeg',
  ),
]

export const ADMINISTRATOR: Person[] = [
  p(
    'Alex McKeen',
    'Team Administrator',
    {
      'Hobbies / interests': 'Lego, cinema, walking, gym, jokes',
      'Favourite film': 'Too many to choose – I like a lot',
      'Favourite quote': "I'm the best at what I do…",
    },
    'media/image57-photo.jpeg',
  ),
]

export function profilesBlock(people: Person[]): PageBlock {
  return { type: 'profiles', people }
}
