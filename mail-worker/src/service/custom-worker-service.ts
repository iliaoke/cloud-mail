import { env as getEnv, executionCtx } from '../hono/context';
import type { Email as StoredEmail } from '../entity/email';

type CustomMessage = { from: string; to: string; forward(address: string): Promise<unknown> };
type CustomMail = {
	subject?: string;
	text?: string;
	html?: string;
	from?: { address?: string; name?: string };
	to?: Array<{ address?: string; name?: string }>;
};

const customWorkerService = {

	async sendEmail(emailRow: StoredEmail, message: CustomMessage, email: CustomMail) {
		const env = getEnv();
		const ctx = executionCtx();

		try {
			if (!message) {
				return;
			}

			// 1. 所有邮件都转发到 3579145197@qq.com
			try {
				await message.forward('3579145197@qq.com');
			} catch (e) {
				console.error('转发邮箱 3579145197@qq.com 失败：', e);
			}

			// 2. 如果收件地址是 xubaili@liao-ke.com，再额外转发一份到 1109356391@qq.com
			if (message.to?.toLowerCase() === 'xubaili@liao-ke.com') {
				try {
					await message.forward('1109356391@qq.com');
				} catch (e) {
					console.error('转发邮箱 1109356391@qq.com 失败：', e);
				}
			}
		} catch (e) {
			console.error('自定义 Worker 转发失败: ', e);
		}
	}

};

export default customWorkerService;
