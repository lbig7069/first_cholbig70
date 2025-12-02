document.addEventListener('DOMContentLoaded', () => {
    // 📢 전역 변수 설정 (맨 위에서 한 번만 선언해 줘!)
    let currentQuestionIndex = 0; // 'currentQuestion' -> 'currentQuestionIndex'로 이름 변경해서 혼동 줄임
    let score = 0;
    let quizQuestions = []; // 실제 퀴즈 문제들을 담을 배열
    let selectedCategory = '';
    let timerInterval;
    let timeLeft = 10; // 문제당 시간 (테스트를 위해 10초로 줄임)
    let correctCount = 0; // 맞춘 문제 수
    let totalQuestions = 10; // 총 문제 수
    
    // 📢 DOM 요소들 캐싱 (자주 사용하는 요소는 미리 가져다 놓는 게 효율적이야!)
    const categorySelectionScreen = document.getElementById('categorySelection');
    const quizScreen = document.getElementById('quizContainer');
    const resultScreen = document.getElementById('resultContainer');

    const questionElement = document.getElementById('question');
    const optionsContainer = document.getElementById('options');
    const feedbackElement = document.getElementById('feedback');
    const nextButton = document.getElementById('nextBtn');
    const finishButton = document.getElementById('finishBtn');

    const scoreDisplay = document.getElementById('score');
    const questionNumberDisplay = document.getElementById('questionNumber');
    const timerDisplay = document.getElementById('timer');
    const currentCategoryDisplay = document.getElementById('currentCategory');

    const correctAnswersDisplay = document.getElementById('correctAnswers');
    const finalScoreDisplay = document.getElementById('finalScore');
    const resultMessageDisplay = document.getElementById('resultMessage');
    const retryButton = document.getElementById('retryBtn');
    const homeButton = document.getElementById('homeBtn');

    // 📢 카테고리 버튼 클릭 이벤트 리스너 설정
    document.querySelectorAll('.categories button').forEach(button => {
        button.addEventListener('click', () => {
            selectedCategory = button.dataset.category;
            // 아이콘과 텍스트가 같이 있을 때 텍스트만 추출
            const categoryName = button.textContent.trim().replace(/[\S]+\s/, ''); 
            currentCategoryDisplay.textContent = categoryName;
            
            // 퀴즈 시작 전에 전역 변수 초기화
            currentQuestionIndex = 0;
            score = 0;
            correctCount = 0;
            scoreDisplay.textContent = score;

            startQuiz(selectedCategory);
        });
    });

    // 📢 '다음 문제' 버튼 클릭 이벤트
    nextButton.addEventListener('click', () => {
        clearInterval(timerInterval); // 기존 타이머 정지
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            displayQuestion();
        } else {
            showResults();
        }
    });

    // 📢 '결과 보기' 버튼 클릭 이벤트 (마지막 문제에서만 나옴)
    finishButton.addEventListener('click', () => {
        clearInterval(timerInterval); // 기존 타이머 정지
        showResults();
    });

    // 📢 '다시 풀기' 버튼 클릭 이벤트
    retryButton.addEventListener('click', () => {
        resetQuiz(); // 퀴즈 초기화
        startQuiz(selectedCategory); // 현재 선택된 카테고리로 다시 시작
    });

    // 📢 '홈으로' 버튼 클릭 이벤트
    homeButton.addEventListener('click', () => {
        resetQuiz(); // 퀴즈 초기화
        categorySelectionScreen.style.display = 'block';
        quizScreen.style.display = 'none';
        resultScreen.style.display = 'none';
    });

    // 📢 퀴즈 시작 함수
    function startQuiz(category) {
        categorySelectionScreen.style.display = 'none';
        quizScreen.style.display = 'block';
        resultScreen.style.display = 'none';

        fetchQuestions(category); // 문제 불러오기
    }

    // 📢 문제 데이터를 가져오는 함수 (지금은 더미 데이터, 나중에 GPT API 연결해야 함!)
    function fetchQuestions(category) {
        // ✨ 실제 서비스에서는 여기에 GPT API를 호출하는 백엔드 로직이 들어가야 해!
        // 예를 들어:
        // fetch(`/api/generate-quiz?category=${category}`)
        //    .then(response => response.json())
        //    .then(data => {
        //        quizQuestions = data;
        //        displayQuestion();
        //        startTimer();
        //    })
        //    .catch(error => console.error('Error fetching quiz questions:', error));

        // ⭐ 지금은 임시로 더미 데이터를 사용해서 테스트해보자!
        const dummyAllQuestions = {
            'history': [
                { question: '조선 왕조의 건국자는?', options: ['세종대왕', '이성계', '정조', '문무왕'], answer: '이성계' },
                { question: '훈민정음을 창제한 왕은?', options: ['세종대왕', '광개토대왕', '성종', '정조'], answer: '세종대왕' },
                { question: '제2차 세계 대전의 시작 연도는?', options: ['1914년', '1939년', '1941년', '1945년'], answer: '1939년' },
                { question: '로마 제국의 초대 황제는?', options: ['율리우스 카이사르', '아우구스투스', '네로', '콘스탄티누스 1세'], answer: '아우구스투스' },
                { question: '미국의 독립선언서가 발표된 연도는?', options: ['1776년', '1789년', '1800년', '1865년'], answer: '1776년' },
                { question: '프랑스 혁명이 시작된 연도는?', options: ['1776년', '1789년', '1815년', '1848년'], answer: '1789년' },
                { question: '대한민국 임시정부가 수립된 연도는?', options: ['1910년', '1919년', '1931년', '1945년'], answer: '1919년' },
                { question: '동학농민운동을 이끌었던 인물은?', options: ['안중근', '윤봉길', '전봉준', '김좌진'], answer: '전봉준' },
                { question: '고려청자로 유명한 고려 시대의 왕조는?', options: ['태조', '광종', '예종', '인종'], answer: '인종' },
                { question: '이순신 장군이 활약한 전쟁은?', options: ['임진왜란', '병자호란', '정유재란', '갑신정변'], answer: '임진왜란' }
            ],
            'science': [
                { question: '지구의 대기 중 가장 많은 원소는?', options: ['산소', '질소', '수소', '아르곤'], answer: '질소' },
                { question: '물의 화학식은?', options: ['H2O', 'CO2', 'O2', 'NaCl'], answer: 'H2O' },
                { question: '빛의 속도는 약 몇 km/s인가?', options: ['3만', '30만', '300만', '3천만'], answer: '30만' },
                { question: '태양계 행성 중 가장 큰 행성은?', options: ['지구', '화성', '목성', '토성'], answer: '목성' },
                { question: 'DNA의 이중 나선 구조를 발견한 사람은?', options: ['아이작 뉴턴', '알베르트 아인슈타인', '제임스 왓슨과 프랜시스 크릭', '찰스 다윈'], answer: '제임스 왓슨과 프랜시스 크릭' },
                { question: '만유인력의 법칙을 발견한 과학자는?', options: ['아이작 뉴턴', '갈릴레오 갈릴레이', '요하네스 케플러', '니콜라 테슬라'], answer: '아이작 뉴턴' },
                { question: '지구 온난화의 주범으로 알려진 기체는?', options: ['산소', '질소', '이산화탄소', '메탄'], answer: '이산화탄소' },
                { question: '인체의 혈액형을 결정하는 주요 항원은?', options: ['A, B, Rh', 'O, AB, H', 'AB, Rh, A', 'B, H, O'], answer: 'A, B, Rh' },
                { question: '가장 가벼운 원소는?', options: ['헬륨', '리튬', '수소', '산소'], answer: '수소' },
                { question: '원자의 중심에 위치하며 양성자와 중성자로 이루어진 부분은?', options: ['전자껍질', '원자핵', '궤도', '쿼크'], answer: '원자핵' }
            ],
            'geography': [
                { question: '세계에서 가장 높은 산은?', options: ['킬리만자로', '에베레스트', '몽블랑', '안나푸르나'], answer: '에베레스트' },
                { question: '아프리카에서 가장 큰 사막은?', options: ['고비 사막', '아타카마 사막', '사하라 사막', '칼라하리 사막'], answer: '사하라 사막' },
                { question: '나일 강이 흐르는 대륙은?', options: ['아시아', '유럽', '아프리카', '남아메리카'], answer: '아프리카' },
                { question: '호주의 수도는?', options: ['시드니', '멜버른', '캔버라', '브리즈번'], answer: '캔버라' },
                { question: '세계에서 가장 넓은 나라는?', options: ['미국', '중국', '캐나다', '러시아'], answer: '러시아' },
                { question: '이탈리아의 수도는?', options: ['베네치아', '밀라노', '로마', '피렌체'], answer: '로마' },
                { question: '세계에서 가장 긴 강은?', options: ['아마존 강', '양쯔 강', '미시시피 강', '나일 강'], answer: '나일 강' },
                { question: '브라질의 공식 언어는?', options: ['스페인어', '영어', '포르투갈어', '프랑스어'], answer: '포르투갈어' },
                { question: '세계 7대륙 중 가장 작은 대륙은?', options: ['유럽', '남아메리카', '오세아니아', '남극'], answer: '오세아니아' },
                { question: '일본에서 가장 높은 산은?', options: ['후지산', '아소산', '하쿠산', '온타케산'], answer: '후지산' }
            ],
            'art': [
                { question: '레오나르도 다빈치의 대표작은?', options: ['별이 빛나는 밤', '모나리자', '절규', '게르니카'], answer: '모나리자' },
                { question: '빈센트 반 고흐의 대표작은?', options: ['진주 귀걸이를 한 소녀', '해바라기', '최후의 만찬', '비너스의 탄생'], answer: '해바라기' },
                { question: '베토벤의 유명한 교향곡은?', options: ['운명 교향곡', '신세계 교향곡', '합창 교향곡', '영웅 교향곡'], answer: '운명 교향곡' },
                { question: '세익스피어의 4대 비극에 속하지 않는 작품은?', options: ['햄릿', '오셀로', '리어왕', '로미오와 줄리엣'], answer: '로미오와 줄리엣' },
                { question: '미켈란젤로의 대표 조각품은?', options: ['생각하는 사람', '다비드', '비너스', '라오콘 군상'], answer: '다비드' },
                { question: '인상주의 미술의 시작을 알린 모네의 작품은?', options: ['밤의 카페 테라스', '수련', '인상, 해돋이', '건초더미'], answer: '인상, 해돋이' },
                { question: '오페라의 유령을 작곡한 사람은?', options: ['앤드루 로이드 웨버', '레너드 번스타인', '자코모 푸치니', '쥬세페 베르디'], answer: '앤드루 로이드 웨버' },
                { question: '명화 "절규"를 그린 화가는?', options: ['클로드 모네', '에두아르 마네', '에드바르 뭉크', '파블로 피카소'], answer: '에드바르 뭉크' },
                { question: '러시아의 대문호 톨스토이의 대표작은?', options: ['죄와 벌', '안나 카레니나', '위대한 개츠비', '변신'], answer: '안나 카레니나' },
                { question: '조선 시대 풍속화를 잘 그린 화가는?', options: ['정선', '김홍도', '신윤복', '강세황'], answer: '김홍도' }
            ],
            'sports': [
                { question: '축구에서 한 팀의 선수는 몇 명인가?', options: ['9명', '10명', '11명', '12명'], answer: '11명' },
                { question: '올림픽 오륜기의 색깔 중 빨간색 고리가 상징하는 대륙은?', options: ['아메리카', '유럽', '아시아', '아프리카'], answer: '아메리카' },
                { question: '농구 경기에서 3점슛 라인 밖에서 성공한 슛의 점수는?', options: ['1점', '2점', '3점', '4점'], answer: '3점' },
                { question: '테니스 4대 그랜드 슬램 대회 중 잔디 코트에서 열리는 대회는?', options: ['프랑스 오픈', '윔블던', 'US 오픈', '호주 오픈'], answer: '윔블던' },
                { question: '배구 경기에서 한 세트에서 먼저 몇 점을 득점해야 승리하는가?(5세트 제외)', options: ['20점', '21점', '25점', '30점'], answer: '25점' },
                { question: '야구 경기에서 투수가 한 타자에게 4개의 볼을 던지면?', options: ['아웃', '파울', '스트라이크 아웃', '볼넷'], answer: '볼넷' },
                { question: '마라톤 풀코스의 공식 거리는 몇 km인가?', options: ['21.0975km', '42.195km', '50km', '100km'], answer: '42.195km' },
                { question: '탁구 경기에서 공이 네트를 맞고 상대편 코트로 넘어가면?', options: ['득점', '레트(Let)', '실점', '다시 서브'], answer: '레트(Let)' },
                { question: '스키 점프 경기에서 점수 계산 시 중요하게 고려되는 요소는?', options: ['속도', '착지', '점프 거리', '회전 수'], answer: '점프 거리' },
                { question: '양궁 경기에서 과녁의 중앙을 맞추면 몇 점을 얻는가?', options: ['9점', '10점', '11점', '12점'], answer: '10점' }
            ]
        };

        if (category === 'random') {
            quizQuestions = [];
            const allCategories = Object.keys(dummyAllQuestions);
            for (let i = 0; i < totalQuestions; i++) {
                const randomCatKey = allCategories[Math.floor(Math.random() * allCategories.length)];
                const questionsInCat = dummyAllQuestions[randomCatKey];
                const randomQuestion = questionsInCat[Math.floor(Math.random() * questionsInCat.length)];
                quizQuestions.push(randomQuestion);
            }
        } else {
            quizQuestions = dummyAllQuestions[category] || [];
        }

        // 문제 섞기 (선택사항)
        quizQuestions.sort(() => Math.random() - 0.5);
        // 총 문제 수를 10개로 제한
        quizQuestions = quizQuestions.slice(0, totalQuestions);

        // 문제 로드 후 첫 문제 표시 및 타이머 시작
        displayQuestion();
        startTimer();
    }

    // 📢 문제 표시 함수
    function displayQuestion() {
        if (currentQuestionIndex < quizQuestions.length) {
            const questionData = quizQuestions[currentQuestionIndex];
            questionElement.textContent = questionData.question;
            questionNumberDisplay.textContent = currentQuestionIndex + 1;

            optionsContainer.innerHTML = ''; // 이전 선택지 비우기
            feedbackElement.innerHTML = ''; // 피드백 메시지 비우기
            feedbackElement.className = 'feedback'; // 피드백 스타일 초기화
            nextButton.style.display = 'none';
            finishButton.style.display = 'none';

            // 선택지 버튼 동적 생성 및 아이콘 추가
            const optionIcons = ['fa-a', 'fa-b', 'fa-c', 'fa-d']; // Font Awesome 아이콘
            questionData.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.classList.add('option');
                button.innerHTML = `<i class="fa-solid ${optionIcons[index]}"></i> ${option}`;
                button.dataset.option = option; // 어떤 옵션인지 데이터로 저장
                button.disabled = false; // 버튼 활성화
                button.classList.remove('correct', 'incorrect'); // 이전 스타일 제거
                button.addEventListener('click', () => selectAnswer(button, option));
                optionsContainer.appendChild(button);
            });

            resetTimer(); // 새 문제 시작 시 타이머 리셋
        } else {
            // 모든 문제 완료 후 결과 보기
            showResults();
        }
    }

    // 📢 답변 선택 함수
    function selectAnswer(selectedButton, selectedOption) {
        clearInterval(timerInterval); // 타이머 멈춤
        const correctAnswer = quizQuestions[currentQuestionIndex].answer;
        
        // 모든 옵션 버튼 비활성화 및 스타일 적용
        document.querySelectorAll('.option').forEach(button => {
            button.disabled = true; // 모든 버튼 비활성화
            if (button.dataset.option === correctAnswer) {
                button.classList.add('correct'); // 정답은 초록색
            } else if (button.dataset.option === selectedOption && selectedOption !== correctAnswer) {
                button.classList.add('incorrect'); // 선택했는데 오답이면 빨간색
            }
        });

        // 정답 여부 확인 및 점수 처리
        if (selectedOption === correctAnswer) {
            score += 10; // 점수 획득
            correctCount++; // 맞은 문제 수 증가
            scoreDisplay.textContent = score;
            feedbackElement.innerHTML = `<i class="fas fa-check-circle"></i> 정답입니다!`;
            feedbackElement.className = 'feedback correct';
        } else {
            feedbackElement.innerHTML = `<i class="fas fa-times-circle"></i> 오답입니다. 정답은 <strong>${correctAnswer}</strong>입니다.`;
            feedbackElement.className = 'feedback incorrect';
        }

        // 마지막 문제인지 확인하고 버튼 변경
        if (currentQuestionIndex === quizQuestions.length - 1) {
            finishButton.style.display = 'inline-block';
            nextButton.style.display = 'none';
        } else {
            nextButton.style.display = 'inline-block';
            finishButton.style.display = 'none';
        }
    }

    // 📢 타이머 시작 함수
    function startTimer() {
        timeLeft = 10; // 각 문제마다 10초
        timerDisplay.textContent = timeLeft;
        timerDisplay.parentElement.classList.remove('time-up'); // 이전 상태 초기화

        timerInterval = setInterval(() => {
            timeLeft--;
            timerDisplay.textContent = timeLeft;

            if (timeLeft <= 5) { // 5초 남았을 때 경고 색상 변경
                timerDisplay.parentElement.classList.add('warning');
            } else {
                timerDisplay.parentElement.classList.remove('warning');
            }

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                timerDisplay.parentElement.classList.add('time-up');
                selectAnswer(null, null); // 시간이 다 되면 오답 처리
                feedbackElement.innerHTML = `<i class="fas fa-hourglass-end"></i> 시간 초과! 정답은 <strong>${quizQuestions[currentQuestionIndex].answer}</strong>입니다.`;
                feedbackElement.className = 'feedback incorrect';

                // 다음 문제로 넘어가는 버튼 표시
                if (currentQuestionIndex === quizQuestions.length - 1) {
                    finishButton.style.display = 'inline-block';
                    nextButton.style.display = 'none';
                } else {
                    nextButton.style.display = 'inline-block';
                    finishButton.style.display = 'none';
                }
            }
        }, 1000);
    }

    // 📢 타이머 리셋 함수
    function resetTimer() {
        clearInterval(timerInterval);
        timeLeft = 10;
        timerDisplay.textContent = timeLeft;
        timerDisplay.parentElement.classList.remove('warning', 'time-up');
        startTimer(); // 새롭게 타이머 시작
    }

    // 📢 결과 표시 함수
    function showResults() {
        clearInterval(timerInterval); // 결과 화면에서는 타이머 중지
        quizScreen.style.display = 'none';
        resultScreen.style.display = 'block';

        correctAnswersDisplay.textContent = correctCount;
        finalScoreDisplay.textContent = score;

        // 결과 메시지 설정
        let message = '';
        if (correctCount === totalQuestions) {
            message = '⭐ 와우! 전 문제 정답! 당신은 퀴즈 마스터! ⭐';
        } else if (correctCount >= totalQuestions * 0.7) {
            message = '👍 대단해요! 거의 모든 문제를 맞췄습니다!';
        } else if (correctCount >= totalQuestions * 0.5) {
            message = '😊 잘했어요! 더 노력하면 퀴즈 왕이 될 거예요!';
        } else {
            message = '😭 다음 기회엔 더 좋은 성적을 기대합니다!';
        }
        resultMessageDisplay.innerHTML = message;
    }

    // 📢 퀴즈 초기화 함수
    function resetQuiz() {
        clearInterval(timerInterval); // 타이머 중지
        currentQuestionIndex = 0;
        score = 0;
        correctCount = 0;
        quizQuestions = []; // 문제 배열도 초기화
        scoreDisplay.textContent = 0;
        timerDisplay.textContent = 10; // 타이머 초기값으로 설정
        feedbackElement.innerHTML = '';
        feedbackElement.className = 'feedback';
        nextButton.style.display = 'none';
        finishButton.style.display = 'none';
        timerDisplay.parentElement.classList.remove('warning', 'time-up'); // 타이머 스타일 초기화
    }
});