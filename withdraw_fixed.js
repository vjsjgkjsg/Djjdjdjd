// ===== ИСПРАВЛЕННАЯ ФУНКЦИЯ ВЫВОДА =====
function submitWithdrawFixed() {
    if (!window.game) return;
    
    const method = document.getElementById('withdrawMethod').value;
    const phone = document.getElementById('withdrawNumber').value.trim();
    const amount = parseInt(document.getElementById('withdrawAmount').value);
    
    console.log('Вывод:', { method, phone, amount }); // DEBUG
    
    // Валидация
    if (!phone) {
        toast('❌ Укажите номер телефона!', 'error');
        return;
    }
    
    if (!amount || amount < CONFIG.MIN_WITHDRAW) {
        toast(`❌ Минимум ${CONFIG.MIN_WITHDRAW} ₸!`, 'error');
        return;
    }
    
    // Проверка баланса в тенге
    const balanceTenge = Math.floor(window.game.data.balance * CONFIG.NK_TO_TENGE);
    
    if (amount > balanceTenge) {
        toast('❌ Недостаточно средств!', 'error');
        return;
    }
    
    // Вычисляем сколько NK списать
    const nkToDeduct = Math.floor(amount / CONFIG.NK_TO_TENGE);
    
    // Списываем с баланса
    window.game.data.balance -= nkToDeduct;
    
    // Создаём запись в истории
    const withdrawal = {
        amount: amount,
        method: method,
        phone: phone,
        status: 'pending',
        date: new Date().toLocaleString('ru-RU'),
        nk: nkToDeduct
    };
    
    if (!window.game.data.history) {
        window.game.data.history = [];
    }
    window.game.data.history.unshift(withdrawal);
    
    // Сохраняем
    window.game.save();
    window.game.update();
    window.game.withdrawUpdate();
    
    // Отправляем в Telegram
    if (window.telegramBot) {
        const userName = localStorage.getItem('neoklin_name') || 'Неизвестен';
        const userAvatar = localStorage.getItem('neoklin_avatar') || '❓';
        
        window.telegramBot.sendWithdrawal(
            {
                name: `${userAvatar} ${userName}`,
                userId: social.userId
            },
            {
                phone: phone,
                amount: amount,
                nk: nkToDeduct
            }
        ).then(success => {
            if (success) {
                console.log('✅ Отправлено в Telegram!');
            }
        });
    }
    
    // Очищаем поля
    document.getElementById('withdrawNumber').value = '';
    document.getElementById('withdrawAmount').value = '';
    
    // Уведомления
    sound.success();
    modal('✅', 'Заявка принята!', 'Ваша заявка отправлена на обработку', `${amount} ₸`);
    toast('✅ Заявка успешно отправлена!', 'success');
    
    console.log('✅ Вывод обработан!');
}

// Переопределяем функцию в UI
if (window.ui && typeof window.ui.submitWithdraw === 'function') {
    window.ui.submitWithdraw = submitWithdrawFixed;
}

console.log('✅ Withdraw function fixed!');
