import { Controller } from '@nestjs/common';
import { AuthServiceService } from './auth-service.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AuthServiceController {
	constructor(private readonly authServiceService: AuthServiceService) { }

	@MessagePattern({ cmd: 'login' })
	async handleLogin(data: any) {
		return this.authServiceService.login(data);
	}
}
