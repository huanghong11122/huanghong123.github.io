// 游戏状态
let secretNumber = Math.floor(Math.random() * 100) + 1;
let guessCount = 0;
let bestScore = localStorage.getItem('bestScore') || '-';
let hintUsed = false;

// DOM元素
const guessInput = document.getElementById('guessInput');
const tipElement = document.getElementById('tip');
const countElement = document.getElementById('count');
const bestScoreElement = document.getElementById('bestScore');
const hintText = document.getElementById('hintText');
const hintRange = document.getElementById('hintRange');
const hintModal = document.getElementById('hintModal');
const currentLevel = document.getElementById('currentLevel');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    bestScoreElement.textContent = bestScore;
    guessInput.focus();
    
    // 回车提交
    guessInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkGuess();
    });
});

// 检查猜测
function checkGuess() {
    const userGuess = parseInt(guessInput.value);
    
    // 验证输入
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        showTip("请输入1-100之间的数字！", "error");
        shakeElement(guessInput);
        return;
    }
    
    // 更新计数
    guessCount++;
    countElement.textContent = guessCount;
    
    // 判断结果
    if (userGuess > secretNumber) {
        showTip(`📈 猜大了！试试更小的数字`, "high");
    } else if (userGuess < secretNumber) {
        showTip(`📉 猜小了！试试更大的数字`, "low");
    } else {
        handleSuccess();
    }
    
    // 清空输入
    guessInput.value = "";
    guessInput.focus();
}

// 显示提示
function showTip(message, type) {
    const icons = {
        high: "📈",
        low: "📉",
        success: "🎉",
        error: "❌",
        hint: "💡"
    };
    
    const colors = {
        high: "#ef4444",
        low: "#3b82f6",
        success: "#10b981",
        error: "#ef4444",
        hint: "#f59e0b"
    };
    
    tipElement.innerHTML = `
        <span class="tip-icon">${icons[type] || '🤔'}</span>
        <span class="tip-text">${message}</span>
    `;
    
    tipElement.style.borderLeftColor = colors[type] || "#6366f1";
    tipElement.style.background = `linear-gradient(135deg, ${colors[type]}15, ${colors[type]}05)`;
    
    // 添加动画
    tipElement.style.animation = 'none';
    setTimeout(() => {
        tipElement.style.animation = 'fadeIn 0.5s';
    }, 10);
}

// 处理成功
function handleSuccess() {
    showTip(`🎉 恭喜猜对！答案就是 ${secretNumber}，共猜了 ${guessCount} 次！`, "success");
    guessInput.disabled = true;
    
    // 更新最佳记录
    if (bestScore === '-' || guessCount < parseInt(bestScore)) {
        bestScore = guessCount;
        localStorage.setItem('bestScore', bestScore);
        bestScoreElement.textContent = bestScore;
        showTip(`🏆 新纪录！最佳成绩：${bestScore} 次`, "success");
    }
    
    // 添加成功动画
    document.querySelector('.game-container').classList.add('success-animation');
    setTimeout(() => {
        document.querySelector('.game-container').classList.remove('success-animation');
    }, 500);
    
    // 更新等级
    updateLevel();
}

// 更新等级
function updateLevel() {
    let level = "初级";
    if (guessCount <= 5) level = "大师";
    else if (guessCount <= 10) level = "专家";
    else if (guessCount <= 15) level = "高手";
    
    currentLevel.textContent = level;
}

// 重置游戏
function resetGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    guessCount = 0;
    hintUsed = false;
    
    countElement.textContent = guessCount;
    guessInput.disabled = false;
    guessInput.value = "";
    guessInput.focus();
    
    showTip("🤔 开始新的挑战吧！", "default");
    currentLevel.textContent = "初级";
}

// 显示提示
function showHint() {
    if (hintUsed) {
        showTip("本轮已使用提示！", "error");
        return;
    }
    
    hintUsed = true;
    const range = Math.floor(secretNumber / 10) * 10;
    hintRange.textContent = `${range}-${range + 10}`;
    hintModal.style.display = "block";
}

// 关闭提示
function closeHint() {
    hintModal.style.display = "none";
}

// 点击模态框外部关闭
window.onclick = function(event) {
    if (event.target == hintModal) {
        hintModal.style.display = "none";
    }
}

// 震动效果
function shakeElement(element) {
    element.style.animation = 'shake 0.5s';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// 添加震动动画
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);
