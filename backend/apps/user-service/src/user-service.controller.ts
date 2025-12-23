import { Controller } from '@nestjs/common';
import { UserServiceService } from './user-service.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class UserServiceController {
	constructor(private readonly userService: UserServiceService) { }

	@MessagePattern({ cmd: 'get_user_profile' })
	getUser(data: { email: string }) {
		return this.userService.getUser({ email: data.email })
	}

	@MessagePattern({ cmd: 'find_or_create' })
	async findOrCreate(data: any) {
		return this.userService.findOrCreate(data);
	}

	@MessagePattern({ cmd: "put_user_profile" })
	async updateUserProfile(data: any) {
		return this.userService.updateProfile(data);
	}
}
