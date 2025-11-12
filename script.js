// 主题配置 - 使用官方配色方案
const themes = {
    'star-blue': {
        primary: '#18B7F6',
        secondary: '#666BCE',
        accent: '#D7EEF6',
        text: '#ffffff',
        cardBg: 'rgba(24, 183, 246, 0.2)',
        gradient: ['#18B7F6', '#666BCE', '#D7EEF6']
    },
    'gold-glitter': {
        primary: '#FFD64F',
        secondary: '#FFE46B',
        accent: '#FFF5C7',
        text: '#ffffff',
        cardBg: 'rgba(255, 214, 79, 0.2)',
        gradient: ['#FFD64F', '#FFE46B', '#FFF5C7']
    },
    'pink-white': {
        primary: '#ff69b4',
        secondary: '#ffb6c1',
        accent: '#fff0f5',
        text: '#ffffff',
        cardBg: 'rgba(255, 105, 180, 0.2)',
        gradient: ['#ff69b4', '#ffb6c1', '#fff0f5']
    }
};

// 示例数据
const sampleData = {
    books: {
        labels: ['家庭', '小说', '心理', '科技', '儿童'],
        datasets: [{
            label: '地区1',
            data: [1200, 2400, 1800, 2200, 1600],
            backgroundColor: 'rgba(59, 130, 246, 0.8)',
            borderColor: 'rgba(59, 130, 246, 1)',
            borderWidth: 2
        }, {
            label: '地区2',
            data: [1050, 2100, 1300, 1600, 1340],
            backgroundColor: 'rgba(139, 92, 246, 0.8)',
            borderColor: 'rgba(139, 92, 246, 1)',
            borderWidth: 2
        }]
    },
    exchange: {
        labels: ['1日', '5日', '10日', '15日', '20日', '25日', '30日'],
        datasets: [{
            label: '2017年7月',
            data: [6.85, 6.82, 6.79, 6.81, 6.83, 6.80, 6.78],
            borderColor: 'rgba(34, 197, 94, 1)',
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            fill: true
        }, {
            label: '2019年7月',
            data: [6.92, 6.89, 6.91, 6.93, 6.90, 6.88, 6.85],
            borderColor: 'rgba(239, 68, 68, 1)',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            fill: true
        }]
    },
    sales: {
        labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
        datasets: [{
            label: '销售额(万元)',
            data: [85, 92, 78, 105, 120, 95],
            backgroundColor: [
                'rgba(59, 130, 246, 0.8)',
                'rgba(139, 92, 246, 0.8)',
                'rgba(34, 197, 94, 0.8)',
                'rgba(245, 158, 11, 0.8)',
                'rgba(239, 68, 68, 0.8)',
                'rgba(168, 85, 247, 0.8)'
            ],
            borderColor: 'rgba(255, 255, 255, 0.8)',
            borderWidth: 2
        }]
    },
    users: {
        labels: ['华北', '华东', '华南', '西南', '西北', '东北'],
        datasets: [{
            data: [25, 30, 20, 12, 8, 5],
            backgroundColor: [
                'rgba(59, 130, 246, 0.8)',
                'rgba(139, 92, 246, 0.8)',
                'rgba(34, 197, 94, 0.8)',
                'rgba(245, 158, 11, 0.8)',
                'rgba(239, 68, 68, 0.8)',
                'rgba(168, 85, 247, 0.8)'
            ],
            borderColor: 'rgba(255, 255, 255, 0.8)',
            borderWidth: 2
        }]
    }
};

// 图表实例
let charts = {};

// 初始化函数
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeCharts();
    setupEventListeners();
    setupHoverEffects();
});

// 初始化主题
function initializeTheme() {
    const savedTheme = localStorage.getItem('dataVizTheme') || 'star-blue';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeButtons(savedTheme);
}

// 更新主题按钮状态
function updateThemeButtons(activeTheme) {
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === activeTheme);
    });
}

// 初始化图表
function initializeCharts() {
    const theme = getCurrentTheme();
    
    // 图书采购图表
    charts.bookChart = new Chart(document.getElementById('bookChart'), {
        type: 'bar',
        data: sampleData.books,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: themes[theme].text, font: { size: 12 } }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: themes[theme].text,
                    bodyColor: themes[theme].text,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y} 本`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: themes[theme].text }
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: themes[theme].text }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });

    // 汇率走势图表
    charts.rateChart = new Chart(document.getElementById('rateChart'), {
        type: 'line',
        data: sampleData.exchange,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: themes[theme].text, font: { size: 12 } }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: themes[theme].text,
                    bodyColor: themes[theme].text
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: themes[theme].text }
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: themes[theme].text }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });

    // 销售数据图表
    charts.salesChart = new Chart(document.getElementById('salesChart'), {
        type: 'bar',
        data: sampleData.sales,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: themes[theme].text,
                    bodyColor: themes[theme].text,
                    callbacks: {
                        label: function(context) {
                            return `销售额: ${context.parsed.y} 万元`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: themes[theme].text }
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: themes[theme].text }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });

    // 用户分布图表
    charts.userChart = new Chart(document.getElementById('userChart'), {
        type: 'doughnut',
        data: sampleData.users,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { 
                        color: themes[theme].text, 
                        font: { size: 12 },
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: themes[theme].text,
                    bodyColor: themes[theme].text,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed}% (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            },
            cutout: '50%'
        }
    });
}

// 获取当前主题
function getCurrentTheme() {
    return document.body.getAttribute('data-theme') || 'star-blue';
}

// 设置事件监听器
function setupEventListeners() {
    // 主题切换
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const theme = this.dataset.theme;
            switchTheme(theme);
        });
    });

    // 关闭详情面板
    document.querySelector('.close-panel').addEventListener('click', function() {
        document.querySelector('.data-panel').classList.remove('active');
    });

    // 卡片点击事件
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', function() {
            const cardType = this.dataset.card;
            showCardDetails(cardType);
        });
    });

    // 键盘事件
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelector('.data-panel').classList.remove('active');
        }
    });
}

// 切换主题
function switchTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('dataVizTheme', theme);
    updateThemeButtons(theme);
    
    // 更新图表颜色
    updateChartColors();
    
    // 添加主题切换动画
    document.body.style.animation = 'none';
    setTimeout(() => {
        document.body.style.animation = 'themeChange 0.5s ease';
    }, 10);
}

// 更新图表颜色
function updateChartColors() {
    const theme = getCurrentTheme();
    
    Object.keys(charts).forEach(chartKey => {
        const chart = charts[chartKey];
        if (chart) {
            chart.options.plugins.legend.labels.color = themes[theme].text;
            chart.options.scales.x.ticks.color = themes[theme].text;
            chart.options.scales.y.ticks.color = themes[theme].text;
            chart.update('active');
        }
    });
}

// 显示卡片详情
function showCardDetails(cardType) {
    const panel = document.querySelector('.data-panel');
    const details = document.getElementById('data-details');
    
    let content = '';
    
    switch (cardType) {
        case 'book-purchase':
            content = `
                <h4>📚 图书采购详细分析</h4>
                <p><span class="highlight">数据来源：</span>2023年图书采购统计</p>
                <p><span class="highlight">分析维度：</span>地区对比、图书类别</p>
                <p><span class="highlight">关键发现：</span></p>
                <ul>
                    <li>小说类图书采购量最大</li>
                    <li>地区1总采购量领先地区2 24.5%</li>
                    <li>科技类图书增长趋势明显</li>
                </ul>
            `;
            break;
        case 'exchange-rate':
            content = `
                <h4>💱 汇率走势分析</h4>
                <p><span class="highlight">数据周期：</span>2017年7月 vs 2019年7月</p>
                <p><span class="highlight">分析维度：</span>月度走势、年际对比</p>
                <p><span class="highlight">关键发现：</span></p>
                <ul>
                    <li>2019年汇率整体高于2017年</li>
                    <li>汇率波动幅度在0.15范围内</li>
                    <li>月底汇率呈现下降趋势</li>
                </ul>
            `;
            break;
        case 'sales-data':
            content = `
                <h4>📊 销售数据详情</h4>
                <p><span class="highlight">统计周期：</span>2023年上半年</p>
                <p><span class="highlight">分析维度：</span>月度销售额、增长趋势</p>
                <p><span class="highlight">关键发现：</span></p>
                <ul>
                    <li>5月份销售额达到峰值</li>
                    <li>上半年总体增长12.5%</li>
                    <li>季度目标完成度85%</li>
                </ul>
            `;
            break;
        case 'user-distribution':
            content = `
                <h4>👥 用户分布统计</h4>
                <p><span class="highlight">统计时间：</span>2023年第二季度</p>
                <p><span class="highlight">分析维度：</span>地区分布、用户活跃度</p>
                <p><span class="highlight">关键发现：</span></p>
                <ul>
                    <li>华东地区用户占比最高(30%)</li>
                    <li>总用户数12,458人</li>
                    <li>活跃用户占比71.8%</li>
                </ul>
            `;
            break;
    }
    
    details.innerHTML = content;
    panel.classList.add('active');
}

// 设置悬停效果
function setupHoverEffects() {
    // 图表悬停显示详细数据
    document.querySelectorAll('canvas').forEach(canvas => {
        canvas.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        canvas.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // 统计数据悬停效果
    document.querySelectorAll('.stat-value').forEach(stat => {
        stat.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        stat.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// 添加主题切换动画CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes themeChange {
        0% { opacity: 0.8; transform: scale(0.98); }
        100% { opacity: 1; transform: scale(1); }
    }
    
    .theme-btn.active {
        transform: scale(1.1);
        box-shadow: 0 0 20px rgba(255, 255, 255, 0.5) !important;
    }
    
    .card:hover .card-content canvas {
        filter: brightness(1.1);
        transition: filter 0.3s ease;
    }
`;
document.head.appendChild(style);

// 随机数据更新（模拟实时数据）
function updateRandomData() {
    setInterval(() => {
        // 随机更新销售数据
        const salesData = sampleData.sales.datasets[0].data;
        const randomIndex = Math.floor(Math.random() * salesData.length);
        const change = (Math.random() - 0.5) * 10;
        salesData[randomIndex] = Math.max(50, salesData[randomIndex] + change);
        
        charts.salesChart.update('active');
    }, 5000);
}

// 启动随机数据更新
// updateRandomData();

// 导出功能供其他模块使用
window.DataViz = {
    switchTheme,
    getCurrentTheme,
    charts
};