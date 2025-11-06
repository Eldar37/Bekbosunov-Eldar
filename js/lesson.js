// Проверка номера Кыргызстана
const kgPhoneInput = document.querySelector('#kg_phone_input');
const kgPhoneButton = document.querySelector('#kg_phone_button');
const kgPhoneResult = document.querySelector('#kg_phone_result');

// Формат: +996 550 64-47-72
const kgReqExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/;

kgPhoneButton.addEventListener('click', () => {
    if (kgReqExp.test(kgPhoneInput.value.trim())) {
        kgPhoneResult.innerHTML = '✅ Этот номер существует (Кыргызстан)';
        kgPhoneResult.style.color = 'green';
    } else {
        kgPhoneResult.innerHTML = '❌ Неверный формат номера';
        kgPhoneResult.style.color = 'red';
    }
});

// Проверка номера России
const ruPhoneInput = document.querySelector('#ru_phone_input');
const ruPhoneButton = document.querySelector('#ru_phone_button');
const ruPhoneResult = document.querySelector('#ru_phone_result');

// Формат: +7 922 123-45-67
const ruReqExp = /^\+7 [489]\d{2} \d{3}-\d{2}-\d{2}$/;

ruPhoneButton.addEventListener('click', () => {
    if (ruReqExp.test(ruPhoneInput.value.trim())) {
        ruPhoneResult.innerHTML = '✅ Этот номер существует (Россия)';
        ruPhoneResult.style.color = 'green';
    } else {
        ruPhoneResult.innerHTML = '❌ Неверный формат номера';
        ruPhoneResult.style.color = 'red';
    }
});

// Проверка ИИН (12 цифр)
const iinInput = document.querySelector('#iin_input');
const iinButton = document.querySelector('#iin_button');
const iinResult = document.querySelector('#iin_result');

const iinReqExp = /^\d{12}$/;

iinButton.addEventListener('click', () => {
    if (iinReqExp.test(iinInput.value.trim())) {
        iinResult.innerHTML = '✅ ИИН корректный';
        iinResult.style.color = 'green';
    } else {
        iinResult.innerHTML = '❌ ИИН должен состоять из 12 цифр';
        iinResult.style.color = 'red';
    }
});


// ================= TAB SLIDER =================
const tabsContentCards = document.querySelectorAll('.tab_content_block');
const tabsItems = document.querySelectorAll('.tab_content_item');
const tabsItemsParents = document.querySelector('.tab_content_items');

const hideTabsContentCards = () => {
    tabsContentCards.forEach(tab => tab.style.display = 'none');
    tabsItems.forEach(tab => tab.classList.remove('tab_content_item_active'));
};

const showTabsContentCards = (index = 0) => {
    tabsContentCards[index].style.display = 'block';
    tabsItems[index].classList.add('tab_content_item_active');
};

hideTabsContentCards();
showTabsContentCards();

tabsItemsParents.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')) {
        tabsItems.forEach((tab, index) => {
            if (event.target === tab) {
                hideTabsContentCards();
                showTabsContentCards(index);
            }
        });
    }
};

let currentIndex = 0;
let intervalId;

const startAutoSlider = () => {
    intervalId = setInterval(() => {
        hideTabsContentCards();
        showTabsContentCards(currentIndex);
        currentIndex = (currentIndex + 1) % tabsItems.length;
    }, 2000);
};
startAutoSlider();

tabsItemsParents.onclick = (event) => {
    clearInterval(intervalId);
    if (event.target.classList.contains('tab_content_item')) {
        tabsItems.forEach((tab, index) => {
            if (event.target === tab) {
                hideTabsContentCards();
                showTabsContentCards(index);
                currentIndex = index;
                startAutoSlider();
            }
        });
    }
};
