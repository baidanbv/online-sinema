import { IsString } from 'class-validator'

export class GenreDto {
	@IsString()
	name: string

	@IsString()
	description: string

	@IsString()
	slug: string

	@IsString()
	icon: string
}
