import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from 'nestjs-typegoose'
import { ActorModel } from './actor.model'
import { ModelType } from '@typegoose/typegoose/lib/types'
import { ActorDto } from './dto/actor.dto'

@Injectable()
export class ActorService {
	constructor(
		@InjectModel(ActorModel) private readonly actorModel: ModelType<ActorModel>
	) {}

	async bySlug(slug: string) {
		const actor = await this.actorModel.findOne({ slug })
		if (!actor) throw new NotFoundException('Actor not found')

		return actor
	}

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
				],
			}
		}

		return this.actorModel
			.find(options)
			.select('-__v -updatedAt')
			.sort({ createdAt: 'desc' })
			.exec()
	}

	// Admin only
	async create() {
		const defaultValue: ActorDto = {
			name: '',
			slug: '',
			photo: '',
		}
		const actor = await this.actorModel.create(defaultValue)

		return actor._id
	}

	async byId(_id: string) {
		const actor = await this.actorModel.findById(_id)

		if (!actor) throw new NotFoundException('Actor not found')

		return actor
	}

	async update(_id: string, dto: ActorModel) {
		const actorDoc = await this.actorModel.findByIdAndUpdate(_id, dto, {
			new: true,
		})
		if (!actorDoc) throw new NotFoundException('Actor not found')

		return actorDoc
	}

	async delete(_id: string) {
		const actorDoc = await this.actorModel.findByIdAndDelete(_id).exec()
		if (!actorDoc) throw new NotFoundException('Actor not found')
		return actorDoc
	}
}
