// ===== TELEGRAM BOT API (ДЛЯ GITHUB PAGES) =====
const BOT_TOKEN = '8589586669:AAHUDTbGYgDm27jvH6ix0PygIO_DH6al_Ls';
const ADMIN_ID = '8129422076'; // Твой Telegram ID

class TelegramBot {
    constructor() {
        this.baseUrl = `https://api.telegram.org/bot${BOT_TOKEN}`;
    }
    
    // Отправка сообщения
    async sendMessage(text) {
        try {
            const response = await fetch(`${this.baseUrl}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: ADMIN_ID,
                    text: text,
                    parse_mode: 'HTML'
                })
            });
            
            const data = await response.json();
            return data.ok;
        } catch (error) {
            console.error('Telegram error:', error);
            return false;
        }
    }
    
    // Отправка заявки на вывод
    async sendWithdrawal(userData, withdrawalData) {
        const message = `
🆕 <b>НОВАЯ ЗАЯВКА НА ВЫВОД</b>

👤 <b>Пользователь:</b> ${userData.name}
🆔 <b>ID:</b> <code>${userData.userId}</code>
📱 <b>Номер:</b> <code>${withdrawalData.phone}</code>

💰 <b>Сумма:</b> ${withdrawalData.amount} ₸
💎 <b>NK:</b> ${withdrawalData.nk.toLocaleString('ru-RU')}

⏰ <b>Дата:</b> ${new Date().toLocaleString('ru-RU')}
        `.trim();
        
        return await this.sendMessage(message);
    }
    
    // Регистрация пользователя
    async registerUser(userData) {
        const message = `
✨ <b>НОВЫЙ ПОЛЬЗОВАТЕЛЬ</b>

👤 <b>Имя:</b> ${userData.avatar} ${userData.name}
🆔 <b>ID:</b> <code>${userData.userId}</code>
⏰ <b>Время:</b> ${new Date().toLocaleString('ru-RU')}
        `.trim();
        
        return await this.sendMessage(message);
    }
    
    // Отправка статистики
    async sendStats(stats) {
        const message = `
📊 <b>СТАТИСТИКА ИГРЫ</b>

👥 <b>Всего кликов:</b> ${stats.totalClicks.toLocaleString('ru-RU')}
💰 <b>Заработано NK:</b> ${stats.totalEarned.toLocaleString('ru-RU')}
📈 <b>Уровень:</b> ${stats.level}
⭐ <b>Звание:</b> ${stats.rank}
        `.trim();
        
        return await this.sendMessage(message);
    }
}

window.telegramBot = new TelegramBot();
console.log('✅ Telegram Bot API loaded (Web-only version)');
