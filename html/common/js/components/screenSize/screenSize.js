import { BTN_TOP_SELECTOR, FLOAT_CLASS, OPEN_CLASS, SMALL_SCREEN_MAX_WIDTH } from './constants.js';

let isCurrentlySmallScreen = undefined;

export function isSmallScreen() {
    return window.innerWidth <= SMALL_SCREEN_MAX_WIDTH;
}


export function checkScreenSizeAndUpdate() {
    const isNowSmallScreen = isSmallScreen();
    if (isCurrentlySmallScreen === undefined || isNowSmallScreen !== isCurrentlySmallScreen) {
        const layoutContainer = document.querySelector('#lay-container');

        if (isNowSmallScreen) {
            updateBtnTopTitle('빠른 메뉴 열림');
            const blockedKeywords = [
                "viewAplyRegist.do",
                "viewAplyRegist.do",
                "viewBgtUsr.do",
                "usrAgtList.do",
                "actHstryRegist.do",
                "viewInsertOutEpsAply.do",
                "actHstryRegist.do",
                "viewInsertEpsChgInfoAply.do",
                "emsFcltyUseAplyRegist.do",
                "selectTeanCommReg.do",
                "selectCompFcltyUseDetail.do",
                "selectTeanCommProcDetail.do",
                "fcltEstimate.do"
            ];
            const currentURL = window.location.href;
            if (blockedKeywords.some(keyword => currentURL.includes(keyword))) {
                
                layoutContainer.style.display = 'none';
                
                const bloackMessage = document.createElement('div');
                bloackMessage.classList.add('bloack-message');

                bloackMessage.innerHTML = `
                    <h3>현재 페이지는 모바일에서 지원되지 않습니다.</h3>
                    <p>원활한 이용을 위해 PC에서 이용해주세요.</p>
                    <div><button class="btn btn-xl round btn-primary" id="ViewModeDesktop">PC버전 보기</button></div>
                `;
                layoutContainer.parentNode.insertBefore(bloackMessage,layoutContainer)
            }
        } else {
            closeFloatMenu();
            updateBtnTopTitle('맨 위로 이동');
            if(document.querySelector('.bloack-message')){
                layoutContainer.style.display = 'block';
                document.querySelector('.bloack-message').remove();
            }
        }
        isCurrentlySmallScreen = isNowSmallScreen;
    }
}

function closeFloatMenu() {
    const floatElement = document.querySelector(`.${FLOAT_CLASS}`);
    if (floatElement && floatElement.classList.contains(OPEN_CLASS)) {
        floatElement.classList.remove(OPEN_CLASS);
    }
}

function updateBtnTopTitle(title) {
    const btnTop = document.querySelector(BTN_TOP_SELECTOR);
    if (btnTop) {
        btnTop.setAttribute('title', title);
    }
}

export function initScreenSizeListener() {
    checkScreenSizeAndUpdate();
    window.addEventListener('resize', checkScreenSizeAndUpdate);
}
