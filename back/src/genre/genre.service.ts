import { Injectable, NotFoundException } from '@nestjs/common'
import { GenreModel } from './genre.model'
import { ModelType } from '@typegoose/typegoose/lib/types'
import { InjectModel } from 'nestjs-typegoose'
import { GenreDto } from './dto/genre.dto'

@Injectable()
export class GenreService {
	constructor(
		@InjectModel(GenreModel) private readonly GenreModel: ModelType<GenreModel>
	) {}

	async getAll(searchTerm?: string) {
		let options = {}

		if (searchTerm) {
			options = {
				$or: [
					{
						name: new RegExp(searchTerm, 'i'),
					},
					{
						slug: new RegExp(searchTerm, 'i'),
					},
					{
						description: new RegExp(searchTerm, 'i'),
					},
				],
			}
		}

		return this.GenreModel.find(options)
			.select('-__v -updatedAt')
			.sort({ createdAt: 'desc' })
			.exec()
	}

	async bySlug(slug: string) {
		const genre = await this.GenreModel.findOne({ slug })

		if (!genre) throw new NotFoundException('Genre not found')

		return genre
	}

	async getCollections() {
		const genres = await this.getAll()
		const collections = genres

		return collections
	}

	// Admin only
	async create() {
		const defaultValue: GenreDto = {
			name: '',
			slug: '',
			description: '',
			icon: '',
		}
		const genre = await this.GenreModel.create(defaultValue)
		return genre._id
	}

	async byId(_id: string) {
		const genre = await this.GenreModel.findById(_id)

		if (!genre) throw new NotFoundException('Genre not found')

		return genre
	}

	async update(_id: string, dto: GenreDto) {
		const genreDoc = await this.GenreModel.findByIdAndUpdate(_id, dto, {
			new: true,
		})

		if (!genreDoc) throw new NotFoundException('Genre not found')

		return genreDoc
	}

	async delete(id: string) {
		const genreDoc = await this.GenreModel.findByIdAndDelete(id).exec()

		if (!genreDoc) throw new NotFoundException('Genre not found')

		return genreDoc
	}
}
