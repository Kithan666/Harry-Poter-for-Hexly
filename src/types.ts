export type House = 'Gryffindor' | 'Slytherin' | 'Hufflepuff' | 'Ravenclaw'

export interface Character {
  id: number
  name: string
  actor: string
  gender: 'male' | 'female'
  house: House
  wandCore: string
  alive: boolean
  image: string
}