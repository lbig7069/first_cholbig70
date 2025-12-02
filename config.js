// config.js - 퀴즈앱 설정 파일

// API 설정
const API_CONFIG = {
    // OpenAI GPT API 키 (실제 사용 시 .env 파일로 관리하는 것을 권장)
    apiKey: 'your_openai_api_key_here',
    
    // API 엔드포인트 설정
    endpoints: {
        quizGeneration: '/api/generate-quiz',
        saveScore: '/api/save-score',
        getLeaderboard: '/api/leaderboard'
    },
    
    // API 요청 설정
    requestSettings: {
        model: 'gpt-4-turbo', // 사용할 GPT 모델
        temperature: 0.7,      // 창의성 수준 (0-1)
        maxTokens: 1000,       // 최대 토큰 수
        timeout: 10000         // 타임아웃(ms)
    }
};

// 퀴즈 카테고리 설정
const QUIZ_CATEGORIES = [
    {
        id: 'history',
        name: '역사',
        icon: 'fa-landmark',
        description: '세계사와 한국사에 관한 문제',
        difficulty: 'medium'
    },
    {
        id: 'science',
        name: '과학',
        icon: 'fa-flask',
        description: '물리, 화학, 생물학 등 과학 지식',
        difficulty: 'medium'
    },
    {
        id: 'geography',
        name: '지리',
        icon: 'fa-globe-asia',
        description: '세계 각국의 지리적 특성과 문화',
        difficulty: 'easy'
    },
    {
        id: 'art',
        name: '예술',
        icon: 'fa-palette',
        description: '미술, 음악, 문학 등 예술 관련 지식',
        difficulty: 'hard'
    },
    {
        id: 'sports',
        name: '스포츠',
        icon: 'fa-futbol',
        description: '다양한 스포츠 종목과 역사',
        difficulty: 'easy'
    },
    {
        id: 'random',
        name: '랜덤',
        icon: 'fa-random',
        description: '모든 카테고리에서 무작위로 선택',
        difficulty: 'mixed'
    }
];

// 게임 설정
const GAME_CONFIG = {
    questionsPerRound: 10,     // 라운드 당 문제 수
    timePerQuestion: 30,       // 문제당 시간(초)
    pointsPerCorrect: 10,      // 정답 시 획득 점수
    bonusTimePoints: true,     // 남은 시간에 따른 보너스 점수 여부
    bonusMultiplier: 0.5,      // 보너스 점수 계산 승수 (남은 시간 * 승수)
    penaltyForWrong: 0,        // 오답 시 감점 (0이면 감점 없음)
    streakBonus: {             // 연속 정답 보너스
        enabled: true,
        threshold: 3,          // 몇 문제 연속 정답부터 보너스 적용
        points: 5              // 보너스 점수
    },
    hintSystem: {              // 힌트 시스템
        enabled: true,
        maxHintsPerGame: 3,    // 게임당 최대 힌트 횟수
        costPerHint: 2         // 힌트당 감점
    }
};

// 사용자 인터페이스 설정
const UI_CONFIG = {
    theme: 'light',            // 기본 테마 (light/dark)
    animations: true,          // 애니메이션 효과 사용 여부
    sound: {                   // 사운드 효과
        enabled: true,
        volume: 0.7
    },
    fontAwesomeIcons: {        // 폰트어썸 아이콘 설정
        correct: 'fa-check-circle',
        incorrect: 'fa-times-circle',
        timer: 'fa-hourglass-half',
        score: 'fa-trophy',
        hint: 'fa-lightbulb',
        next: 'fa-arrow-right',
        home: 'fa-home',
        retry: 'fa-redo'
    },
    leaderboard: {
        show: true,
        maxEntries: 10
    },
    responsiveBreakpoints: {   // 반응형 디자인 브레이크포인트
        mobile: 480,
        tablet: 768,
        desktop: 1024
    }
};

// 로컬 스토리지 키 설정
const STORAGE_KEYS = {
    highScore: 'quiz_high_score',
    userStats: 'quiz_user_stats',
    settings: 'quiz_settings',
    lastPlayed: 'quiz_last_played'
};

// 설정 내보내기
export {
    API_CONFIG,
    QUIZ_CATEGORIES,
    GAME_CONFIG,
    UI_CONFIG,
    STORAGE_KEYS
};