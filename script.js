// DOM 加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initFaq();
    initSmoothScroll();
    initLeadForm();
});

// 移动端菜单
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('active');
        });
        
        // 点击链接后关闭菜单
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                menuBtn.classList.remove('active');
            });
        });
    }
}

// FAQ 手风琴效果
function initFaq() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', function() {
                // 关闭其他展开的项
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // 切换当前项
                item.classList.toggle('active');
            });
        }
    });
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = target.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// 潜在客户表单
function initLeadForm() {
    const form = document.getElementById('leadForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = {};
            
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // 这里可以发送到后端 API
            console.log('表单数据:', data);
            
            // 模拟提交成功
            showToast('提交成功！我们会尽快联系您。', 'success');
            form.reset();
        });
    }
}

// 选择定价方案
function selectPlan(plan) {
    const planNames = {
        'basic': '基础版 - $49',
        'pro': '专业版 - $99',
        'vip': 'VIP 版 - $199/年'
    };
    
    const modal = document.getElementById('paymentModal');
    const planText = document.getElementById('selectedPlan');
    
    if (modal && planText) {
        planText.textContent = '您选择的方案：' + planNames[plan];
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// 关闭模态框
function closeModal() {
    const modal = document.getElementById('paymentModal');
    
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// 点击模态框外部关闭
document.addEventListener('click', function(e) {
    const modal = document.getElementById('paymentModal');
    
    if (modal && e.target === modal) {
        closeModal();
    }
});

// 处理支付
function processPayment(method) {
    const planText = document.getElementById('selectedPlan');
    
    if (planText) {
        const plan = planText.textContent;
        console.log('支付方式:', method, '方案:', plan);
        
        // 这里添加实际的支付逻辑
        switch(method) {
            case 'stripe':
                showToast('正在跳转到 Stripe 支付...', 'success');
                // Stripe 支付逻辑
                break;
            case 'alipay':
                showToast('正在跳转到支付宝支付...', 'success');
                // 支付宝支付逻辑
                break;
            case 'gumroad':
                showToast('正在跳转到 Gumroad...', 'success');
                // Gumroad 支付逻辑
                break;
        }
        
        closeModal();
    }
}

// Toast 通知
function showToast(message, type = 'info') {
    // 移除已存在的 toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // 3秒后移除
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12)';
        } else {
            navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.08)';
        }
    }
});

// 滚动到指定区块
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    
    if (section) {
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = section.offsetTop - navHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}
