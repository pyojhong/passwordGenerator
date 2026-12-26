import {} from 'react-native';

export default function passwordGen() {
    const lowerChar = 'abcdefghijklmnopqrstuvwxyz';
    const upperChar = lowerChar.toUpperCase();
    const numbers = '1234567890';
    const symbols = '!@#$%^&*?';
    const allChars = lowerChar + upperChar + numbers + symbols;

    const index = 8;
    try {
        const password = selectChar(allChars, index);
        if (password !== null) {
            console.log(`패스워드 작성 완료: ${password}`);
            return password;
        } else {
            console.log(`null 발생, 종료`);
            return null;
        }
    } catch (e) {
        console.log('에러:', e);
    }
    
    return null;
}

function selectChar(allChars: string, index: number) {
    try {
        if (!allChars) {
            console.log('문자열 연동 관련 에러 발생');
            return null;
        }
        let password = '';
        for (let i = 0; i < index; i++) {
            const idx = Math.floor(Math.random() * allChars.length);
            password += allChars[idx];
            console.log(`현재 패스워드 진행: ${password}`);
        }
        return password;
    } catch (e) {
        console.log('에러: ', e);
        return null;
    }
};

passwordGen();