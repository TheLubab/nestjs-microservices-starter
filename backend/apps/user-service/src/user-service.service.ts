import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserServiceService {
	constructor(
		@InjectRepository(User)
		private userRepository: Repository<User>,
	) { }

	async findOrCreate(profile: any): Promise<User> {
		// 1. Check if user exists by email
		const existingUser = await this.userRepository.findOneBy({ email: profile.email });

		if (existingUser) {
			return existingUser;
		}

		// 2. Create new user
		const newUser = this.userRepository.create({
			email: profile.email,
			firstName: profile.firstName,
			lastName: profile.lastName,
			picture: profile.picture,
			providerId: profile.accessToken,
		});

		return this.userRepository.save(newUser);
	}

	async getUser(method: { email: string }): Promise<User | null> {
		return await this.userRepository.findOneBy({ email: method.email });
	}

	async updateProfile(data: any): Promise<User> {
		const { email, ...updates } = data;

		const user = await this.userRepository.findOneBy({ email })
		if (!user) {
			throw new Error("USER_NOT_FOUND")
		}

		const newUser: User = {
			...user,
			firstName: updates.firstName ?? user.firstName,
			lastName: updates.lastName ?? user.lastName,
		}

		return this.userRepository.save(newUser)
	}
}
