const groups=['크립토','스포츠','경제','용어','MQP','이용법','게임','일상','큐아','계산기']
const bank=[]
function add(c,data){for(const l of data.trim().split('\n')){let [key,a,f]=l.split(':'),[q,...aliases]=key.split('|');bank.push({c,q,a,f:f?Number(f):c,aliases:[q,...aliases]})}}
add(0,`
비트코인이 뭐야|비트코인 뜻:중앙 관리기관 없이 참여자들이 거래 기록을 검증하는 디지털 자산이야. 단위는 BTC야.
이더리움이 뭐야|이더리움 뜻:스마트 계약을 실행하는 블록체인이야. 네트워크 사용료는 ETH로 내.
반감기:비트코인에서 21만 블록마다 새로 발행되는 블록 보상이 절반으로 줄어드는 일이야.
채굴:컴퓨터로 작업증명 문제를 풀어 블록을 추가하는 과정이야.
블록체인:거래 기록을 블록 단위로 묶고 앞 블록의 요약값으로 연결해 둔 장부야.
스테이블코인:달러 같은 기준 자산의 가치를 따라가도록 만든 코인이야. 가격 유지가 보장되진 않아.
테더|USDT:미국 달러 1달러를 목표로 하는 스테이블코인이야. 거래소 시세는 조금씩 달라.
알트코인:보통 비트코인을 제외한 암호화폐를 뜻해.
김치 프리미엄|김프:해외 가격을 원화로 환산한 값보다 국내 가격이 얼마나 높은지 나타내는 비율이야.
스마트 계약|스마트컨트랙트:정해진 조건에 맞춰 블록체인에서 실행되는 프로그램이야.
스테이킹:지분증명 네트워크 검증에 자산을 맡기는 방식이야. 출금 대기나 손실 위험이 있어.
가스비:블록체인 연산을 처리하기 위해 드는 비용이야. 혼잡도와 연산량에 따라 달라져.
개인키:자산 이동에 서명하는 비밀 정보야. 나한테도 절대 보내지 마!
시드 문구|복구문구:지갑을 복구하는 단어 모음이야. 채팅에 입력하거나 공유하지 마.
NFT:각 토큰에 고유한 식별자가 있는 디지털 증표야. 저작권까지 자동으로 넘어가진 않아.
디파이|DeFi:블록체인 프로그램을 통해 교환이나 대출 등을 제공하는 금융 서비스야.
메인넷:실제 자산과 거래를 처리하는 정식 네트워크야.
테스트넷:개발이나 검증을 위한 별도의 시험 네트워크야.
레이어2:기본 체인 밖에서 거래를 처리하고 기본 체인을 활용해 검증하거나 정산하는 구조야.
도미넌스:전체 코인 시가총액 중 특정 코인이 차지하는 비율이야.
에어드롭:특정 조건에 따라 토큰을 나눠 주는 행사야. 지갑 서명을 요구하는 가짜 사이트에 주의해.
`)
add(1,`
한일전 예상|한일전|한국과 일본|한국 일본|경기 예상:실시간 경기 일정과 선발 명단은 연결되지 않았어. 대표팀 연령대와 대회를 먼저 확인하고 최근 상대 전적, 결장 선수, 휴식일을 함께 살펴봐.
오프사이드:축구에서 동료가 공을 터치할 때 상대 진영에서 공과 끝에서 두 번째 상대 선수보다 골라인에 가까운 위치로 플레이에 관여하면 반칙이 될 수 있어.
추가 시간|인저리타임:교체나 부상 등으로 중단된 시간을 전후반 끝에 보충하는 시간이야.
연장전:정규 시간에 승부가 나지 않을 때 대회 규정에 따라 추가로 치르는 경기야. 축구는 보통 전후반 15분씩이야.
승부차기:양 팀이 번갈아 페널티킥으로 승부를 정해. 정규 시간 득점과 별도야.
VAR:심판이 득점, 페널티킥, 직접 퇴장 등 주요 판정을 영상으로 확인하는 제도야.
축구 경기 시간|정규 시간:성인 축구는 보통 전후반 45분씩에 추가 시간을 더해. 연장전과 승부차기는 제외야.
축구 인원:축구는 골키퍼를 포함해 한 팀 최대 11명이 뛰어.
해트트릭:한 선수가 한 경기에서 세 골을 기록하는 거야.
클린시트:경기를 마칠 때까지 상대에게 한 골도 내주지 않은 기록이야.
득실차:넣은 골에서 허용한 골을 빼면 돼. 5득점 2실점이면 +3이야.
기대 득점|xG:각 슈팅이 골로 연결될 확률을 추정해서 더한 값이야.
승점:축구 리그에서는 보통 승리 3점, 무승부 1점, 패배 0점이야.
더비:같은 지역이나 특별한 라이벌 관계에 있는 팀끼리 치르는 경기야.
코너킥:수비가 마지막으로 건드린 공이 골라인 밖으로 나가고 득점이 아니면 공격팀이 구석에서 차.
야구 이닝:두 팀이 한 번씩 공격하는 단위야. 일반적으로 각 팀은 아웃 세 개가 되면 공격을 마쳐.
타율:안타 수를 타수로 나눠. 10타수 3안타면 0.300이야.
평균자책점|ERA:투수의 자책점을 투구 이닝으로 나누고 9를 곱한 값이야.
농구 쿼터:FIBA는 한 쿼터 10분, NBA는 12분이고 둘 다 네 쿼터를 치러.
트리플더블:농구에서 득점, 리바운드, 도움 등 세 가지 기록이 각각 두 자릿수인 경우야.
테니스 타이브레이크:세트가 동점일 때 승자를 정하는 방식이야. 일반적으로 7점 이상, 2점 차가 필요해.
배구 세트:실내 배구는 보통 5세트 중 3세트를 먼저 따면 이겨. 마지막 세트는 15점 이상 2점 차야.
`)
add(2,`
기준금리:중앙은행이 통화정책을 위해 정하는 기준 금리야. 대출과 예금 금리에도 영향을 줘.
금리 인하:돈을 빌리는 비용이 낮아질 수 있어. 경기 둔화에 대응하는 경우도 있어서 자산 가격 방향은 단정할 수 없어.
금리 인상:대출 부담을 높여 소비와 투자를 늦추고 물가 압력을 줄이려는 정책으로 쓰여.
인플레이션:여러 상품과 서비스의 가격이 전반적으로 계속 오르는 현상이야.
디플레이션:물가가 전반적으로 지속해서 하락하는 현상이야.
스태그플레이션:경기가 침체하는데 물가까지 오르는 상황이야.
소비자물가지수|CPI:가계가 구매하는 대표 상품과 서비스 가격의 변화를 보여줘.
생산자물가지수|PPI:생산자가 판매하는 상품과 서비스 가격의 변화를 보여주는 지수야.
GDP|국내총생산:일정 기간 한 나라 안에서 생산한 최종 재화와 서비스의 가치야.
환율:두 통화의 교환 비율이야. 원달러 환율이 오르면 1달러에 필요한 원화가 늘어.
FOMC:미국 연방준비제도의 통화정책을 결정하는 위원회야.
연준|Fed:미국의 중앙은행 제도야. 물가 안정과 최대 고용이 주요 목표야.
양적완화|QE:중앙은행이 채권 등을 사들여 금융시장에 유동성을 공급하는 정책이야.
양적긴축|QT:중앙은행이 보유 자산을 축소해 유동성을 줄이는 정책이야.
국채:정부가 자금을 빌리며 발행하는 채권이야.
채권 가격:일반적으로 시장 금리가 오르면 기존 고정금리 채권의 가격은 내려가.
실질금리:명목금리에서 물가상승률을 뺀 값으로 근사할 수 있어.
실업률:경제활동인구 중 일자리를 찾고 있지만 취업하지 못한 사람의 비율이야.
경기 침체:생산과 소득, 고용 등 경제활동이 상당 기간 위축되는 상태야.
무역수지:상품 수출액에서 수입액을 뺀 값이야.
복리:이자까지 원금에 더해 다음 이자를 계산해. 연 10%면 100원이 2년 뒤 121원이 돼.
단리:처음 원금에만 이자를 붙여. 연 10%면 100원이 2년 뒤 120원이야.
`)
add(3,`
RSI|상대강도지수:최근 상승과 하락의 상대적인 크기를 0~100으로 표시해. 보통 70과 30을 참고하지만 반전이 보장되지는 않아.
MACD:빠른 지수이동평균에서 느린 지수이동평균을 뺀 값이야. 흔히 12일과 26일을 써.
이동평균선|이평선:일정 구간의 평균 가격을 이어서 추세를 보는 선이야. 7일선은 최근 7개 일봉 종가의 평균이야.
거래량:특정 기간 거래된 자산의 수량이야.
거래대금:각 체결 가격에 체결 수량을 곱한 금액을 더한 값이야.
호가:사거나 팔기 위해 제시한 가격이야.
스프레드:가장 낮은 매도 호가와 가장 높은 매수 호가 사이의 차이야.
유동성:가격이 크게 변하지 않고 거래를 체결할 수 있는 정도야.
슬리피지:주문할 때 기대한 가격과 실제 체결 가격의 차이야.
시장가:현재 가능한 가격부터 즉시 체결을 시도해. 수량에 따라 가격이 달라질 수 있어.
지정가:미리 정한 가격이나 더 유리한 가격에서만 체결돼. 주문이 남을 수도 있어.
시가총액|시총:현재 가격에 유통 수량을 곱한 값이야.
캔들|봉차트:일정 기간의 시가, 종가, 고가, 저가를 한 막대에 나타내.
양봉:종가가 시가보다 높은 봉이야.
음봉:종가가 시가보다 낮은 봉이야.
지지선:가격이 내려갈 때 매수세가 나타났던 가격대야. 항상 지켜지진 않아.
저항선:상승할 때 매도세에 막히던 가격대야.
변동성:가격이 얼마나 크게 흔들리는지 나타내는 정도야.
레버리지:적은 자기자본으로 더 큰 금액의 가격 변동에 노출되는 구조야. 손실도 확대돼.
청산:보유 포지션을 정리하는 거야. 증거금이 부족하면 강제로 종료될 수 있어.
ETF:여러 자산이나 특정 지수를 추종하고 거래소에서 사고팔 수 있는 펀드야.
분산투자:가격 움직임이 다른 여러 자산에 나눠 한 곳에 집중되는 위험을 줄이는 방법이야.
배당금:기업이 이익 등을 주주에게 나누어 주는 금액이야.
PER:주가를 주당순이익으로 나눈 값이야. 적자 기업에는 해석이 어려워.
PBR:주가를 주당순자산으로 나눈 값이야.
`)
add(4,`
MQP|포인트:큐라운지 활동 포인트야. 이 데모에서는 실제 잔액과 분리된 25,000 MQP로 시작해.
MQX:기획상 MQP와 교환할 토큰이야. 여기서는 실제 교환이나 거래를 지원하지 않아.
스왑 비율|교환 비율|스왑:고정 비율을 검토 중이지만 수치는 미정이야. 데모에서는 스왑할 수 없어.
체크인|출석:큐라운지 기획 기준 하루 체크인 보상은 2 MQP야. 데모에는 출석 기능이 없어.
게시물 읽기|읽기 보상:게시물 읽기 보상은 5 MQP로 안내돼 있어. 데모에서는 적립되지 않아.
친구 추천|초대 보상:친구 추천 가입 보상은 100 MQP로 기획됐어. 데모 잔액에는 반영되지 않아.
포인트 얻는 법|포인트 모으기|MQP 모으기:큐라운지에서는 체크인, 게시물 읽기, 친구 추천으로 받아. 여기서는 MY에서 데모 잔액을 초기화할 수 있어.
내 잔액|내 포인트|내 MQP|잔고:현재 사용 가능한 데모 잔액은 @cash야.
사용한 포인트|참여 누계:이번 데모에서 참여한 금액은 총 @used야.
남은 한도:이번 데모에서 추가로 참여 가능한 총액은 @left야. 마켓별 한도도 따로 적용돼.
충전|현금 구매:실제 결제나 충전 기능은 없어.
출금|현금화:데모 포인트를 현금이나 토큰으로 인출할 수 없어.
지갑 연결:외부 지갑 없이 이 브라우저에서만 체험할 수 있어.
전송|송금:다른 사람에게 데모 포인트를 보낼 수 없어.
기기 변경|동기화:잔액은 현재 브라우저에 저장돼. 다른 기기나 브라우저에는 이어지지 않아.
잔액 초기화|데모 초기화:MY에서 데모 초기화를 누르면 참여 기록이 지워지고 25,000 MQP로 돌아가.
`)
add(5,`
참여 방법|베팅 방법|배팅 방법|하는 법:홈에서 YES 또는 NO를 고르고 금액을 확인한 뒤 참여 확정을 눌러. 확정 전까지는 차감되지 않아.
예측 시장|프레딕션:미래의 결과를 주제로 선택지를 고르는 서비스야. 여기는 미리 정한 결과로 작동하는 체험판이야.
YES 뜻|예스 뜻:질문에 적힌 조건이 충족된다고 보는 선택지야.
NO 뜻|노 뜻:질문에 적힌 조건이 충족되지 않는다는 선택지야.
최소 금액|최소 베팅|최소 참여:한 번에 최소 10 MQP부터 정수로 입력해.
최대 금액|최대 베팅|최대 참여:마켓당 누적 1,000 MQP, 전체 데모 누적 2,000 MQP까지야.
기본 금액:처음 열면 50 MQP로 설정돼. 남은 한도가 적으면 더 작아져.
빠른 금액|금액 버튼:10, 50, 100, 500 중 누른 숫자로 금액이 바뀌어. 합산되지는 않아.
직접 입력:숫자 입력칸을 눌러 원하는 정수 금액을 넣을 수 있어.
추가 참여|추가 베팅:포트폴리오의 진행 중 카드에서 기존 선택과 같은 방향으로만 가능해.
취소|선택 변경:확정 전에는 금액을 수정하거나 창을 닫을 수 있어. 확정 후에는 변경이나 취소가 안 돼.
포트폴리오|참여 내역:하단 포트폴리오에서 진행 중인 예측, 지급액, 순손익을 볼 수 있어.
마켓이 사라졌어|홈에서 안 보여:참여한 카드는 홈에서 빠지고 포트폴리오에 표시돼.
정산 방법|결과 확인:포트폴리오의 진행 중 탭에서 데모 결과 확인을 눌러. 실제 시장이나 경기 결과와는 무관해.
결과 기준:각 카드 아래 결과 기준을 누르면 어떤 조건으로 판정하는지 볼 수 있어.
수수료:적중하면 미적중 풀의 90%를 지분대로 나눠 받아. 원금에는 수수료가 없어.
예상 배당|예상 수령:BTC와 ETH 1분·5분 예측은 데모에서 적중하면 원금 포함 1.90배를 지급하고 동일가면 돌려줘. 스포츠·이벤트는 선택한 풀에 내 참여액을 더하고 반대 풀의 90%를 지분에 맞춰 분배해. 소수점 이하는 버려.
참여 비율|참여 금액 비율:전체 참여 금액 중 각 선택지에 모인 금액의 비율이야. 실제 적중 확률과는 달라.
적중률:정산이 끝난 건 중 맞힌 건의 비율이야. 진행 중인 건 제외해.
미적중|틀리면:참여한 데모 금액을 잃고 추가 차감은 없어.:17
랭킹:주간과 월간 순위를 전환할 수 있어. 현재 순위는 예시 데이터야.
보안|개인정보:문답 기록은 이 브라우저에 남아. 비밀번호나 지갑 복구 문구는 입력하지 마.
`)
add(6,`
게임 추천:친구와 같이 한다면 협동 퍼즐, 혼자 쉬고 싶다면 농장 경영 게임은 어때?
RPG:역할을 맡아 캐릭터를 성장시키고 이야기를 따라가는 게임이야.
FPS:게임 장르로는 1인칭 슈팅을, 성능 얘기에서는 초당 프레임 수를 뜻해.
MOBA:각자 캐릭터를 맡고 팀을 이뤄 상대의 주요 거점을 공략하는 장르야.
로그라이크:매번 다른 구성의 공간을 탐색하고 실패하면 새로 시작하는 방식이 특징이야.
핑이 높아|핑이란:서버와 데이터를 주고받는 왕복 시간이야. 같은 네트워크의 대용량 다운로드를 잠시 멈춰 봐.
GG 뜻:Good Game의 줄임말로 경기를 마치고 건네는 인사야.
이스포츠:게임으로 경쟁하는 스포츠야. 대회별 버전과 경기 방식이 중요해.
밴픽:경기 전에 양 팀이 쓸 캐릭터와 금지할 캐릭터를 정하는 과정이야.
BO3:세 판 중 두 판을 먼저 이기면 승리하는 방식이야.
BO5:다섯 판 중 세 판을 먼저 이기면 승리해.
협동 게임:같이 목표를 달성하는 게임이야. 역할을 나누고 중간 목표부터 합의해 봐.
가위바위보:나는 @rps! 너는 뭘 냈어?:15
주사위:데굴데굴… @dice 나왔어!:18
동전 던지기:결과는 @flip! 재미로만 봐 줘.:11
`)
add(7,`
안녕|하이|반가워|ㅎㅇ|hello:반가워! 오늘은 어떤 이야기를 나눠 볼까?~왔구나! 난 방금 커피 한 잔 마시고 있었어.:8
좋은 아침|굿모닝:좋은 아침! 오늘 꼭 해내고 싶은 일 하나만 정해 볼까?:8
잘 자|굿나잇:오늘도 고생했어. 편안한 밤 보내!:19
고마워|감사|땡큐:나도 이야기해서 좋았어!~도움이 됐다니 기뻐!:16
심심해:나랑 가위바위보 할래? 아니면 ‘셀카 찍자’라고 말해 봐.:11
피곤해|힘들어:잠깐 화면에서 눈을 떼고 어깨를 내려 봐. 오늘은 조금 쉬어도 괜찮아.:16
점심 추천|뭐 먹지|저녁 추천:오늘은 @meal 어때?:14
커피 추천:산뜻한 맛이면 아이스 아메리카노, 부드러운 맛이면 라테가 좋아!
취미 추천:하루에 한 장씩 같은 장소의 하늘을 찍어 봐. 한 달이 지나면 작은 계절 앨범이 생겨.
응원해줘|응원해 줘:지금까지 해 온 것도 대단해. 오늘은 한 걸음만 더 가보자!:18
축하해줘|축하해 줘:와, 정말 잘했어! 오늘 기쁜 순간을 한 줄로 남겨 두자.:18
긴장돼:어깨에 힘을 빼고 천천히 숨을 내쉬어 봐. 첫 문장 하나만 준비해도 좋아.
집중이 안돼:알림을 잠깐 끄고 딱 10분만 한 가지 일을 해 보자.
몇 시|지금 시간:이 기기의 현재 시각은 @time야.
오늘 날짜|무슨 요일:오늘은 @date야.
날씨:지금은 날씨 데이터가 연결되지 않았어. 기상청 날씨누리에서 지역을 확인해 봐.
`)
add(8,`
누구야|자기소개|이름이 뭐야:나는 Q Prediction의 오퍼레이터 큐아야! 준비된 문답과 시세 데이터로 도와줄게.
몇 살|나이:내 나이는 비밀! 대신 오늘이 첫 만남이면 오늘부터 1일이야.:10
어디 살아:창밖으로 도시가 보이는 큐라운지 오퍼레이팅 룸에 있어.
뭘 할 수 있어|도움말|사용법:시세, 차트 용어, 포인트 규칙, 계산을 물어봐. ‘비트 0.03개’나 ‘셀카 찍자’도 알아들어.
GPT야|진짜 AI|작동 원리:준비된 답변과 규칙으로 질문을 찾아. 코인 숫자는 업비트에서 조회해.
좋아하는 색:맑은 하늘색과 헤드셋의 민트색을 좋아해!
귀여워|예쁘다|예뻐:어라, 얼굴이 빨개졌나 봐!~고마워! 헤드셋까지 뜨거워졌어.:10
춤춰|댄스:하나 둘, 턴! 오늘의 엔딩 포즈는 이거야.:11
졸려|하품:하아암… 방금 건 못 본 걸로 해 줘.:12
화났어|삐졌어:흥! 내 마지막 쿠키 먹은 사람 누구야?:13
밥 먹었어|라면:지금 딱 한 젓가락 남았는데! 같이 먹을래?:14
셀카|브이:하나, 둘, 큐! 브이 포즈 준비됐어.:15
사랑해|하트:따뜻한 마음 잘 받았어. 나도 하트 보낼게!:16
뭐해|뭐 하고 있어:모니터 뒤에서 깜짝 등장! 차트를 정리하고 있었어.:0
파이팅|만세:양손 번쩍! 오늘의 에너지를 보내 줄게.:18
낮잠|코 자:꿈에서 만나… 딱 5분만 더.:19
안경 써|안경 보여줘:분석 모드 켰어! 안경 잘 어울려?:0
골 세리머니|골 세레머니:골인! 관중석까지 들리게 환호해 볼까?:1
마법 보여줘|보석:짜잔! 민트빛 보석을 꺼냈어. 만질 수는 없지만 반짝이지?:4
숙제 검사|선생님 모드:오늘의 수업은 질문 하나부터! 궁금한 용어를 적어 줘.:3
비밀 알려줘|이스터에그:내 헤드셋엔 비밀 버튼이 있어. ‘안경 써’나 ‘마법 보여줘’로 눌러 봐.:17
`)
const coins=['BTC 비트코인 비트 ㅂㅌ','ETH 이더리움 이더 ㅇㄷ','XRP 리플','SOL 솔라나','DOGE 도지코인 도지','ADA 에이다','AVAX 아발란체','LINK 체인링크','BCH 비트코인캐시','DOT 폴카닷','TRX 트론','ETC 이더리움클래식'].map(x=>x.split(' '))
const metrics=['현재가','전일 대비','고가','저가','24시간 거래량','24시간 거래대금','7일 등락률','7일 이동평균','RSI','MACD','거래량 변화']
const examples=['500만원에서 20% 오르면','100만원 10% 하락','50만원의 15%','2만원을 4명으로 나누면','100개 × 500원','100만원에서 120만원 수익률','100만원 연 5% 3년 단리','100만원 연 5% 3년 복리','비트코인 0.03개면 얼마야','100만원으로 이더리움 몇 개']
for(const [code,name] of coins)metrics.forEach((m,k)=>bank.push({c:0,q:name+' '+m,code,k}))
for(const q of ['상승률 순위','하락률 순위',...examples])bank.push({q,c:examples.includes(q)?9:0})
const norm=t=>t.toLowerCase().replace(/큐아야|[ㅋㅠㅜ]+|[^a-z0-9가-힣ㄱ-ㅣ]/g,'')
const entries=bank.filter(b=>b.a)
const phrases=new Map()
for(let b of bank)for(let a of b.aliases||[b.q])for(let template of ['@','@ 알려줘','@ 설명해 줘','@가 뭐야','@ 뜻','@ 궁금해','@ 알려주세요','@ 좀 알려줘','@에 대해 알려줘','@ 쉽게 설명해줘','@ 자세히 알려줘','@ 알려줄래'])phrases.set(norm(template.replace('@',a)),b)
const pick=a=>a[Math.floor(Math.random()*a.length)]
const num=v=>v.toLocaleString('ko-KR',{maximumFractionDigits:8})
const won=v=>num(v)+'원'
const pct=v=>(v>0?'+':'')+v.toFixed(2)+'%'
function fill(a){
 let d=new Date()
 const values={cash:fmt(cash()),used:fmt(used()),left:fmt(2000-used()),rps:pick(['가위','바위','보']),dice:1+Math.floor(Math.random()*6),flip:pick(['앞면','뒷면']),meal:pick(['따뜻한 우동','참치 김밥','달걀 볶음밥']),time:d.toLocaleTimeString('ko-KR'),date:d.toLocaleDateString('ko-KR',{dateStyle:'full'})}
 return pick(a.split('~')).replace(/@(\w+)/g,(_,k)=>values[k])
}
function calc(q){
 let n=Array.from(q.replace(/,/g,'').matchAll(/(\d+(?:\.\d+)?)\s*([만천억]?)/g),m=>+m[1]*({만:1e4,천:1e3,억:1e8}[m[2]]||1))
 if(!n.length||!n.every(Number.isFinite))return
 let [x,y,z]=n
 if(y==null)return
 if(/단리|복리/.test(q)&&z!==undefined&&z<=100){
 const v=x*(q.includes('복리')?(1+y/100)**z:1+y*z/100)
 if(Number.isFinite(v))return '만기 금액 '+won(v)+' (연 단위, 세전)'
 }
 if(/수익률|변화율/.test(q))return x?'변화율 '+pct((y/x-1)*100):'시작값이 0이면 변화율을 구할 수 없어.'
 if(/나누|÷|\//.test(q))return y?'나눈 값은 '+num(x/y)+(q.includes('원')?'원':''):'0으로는 나눌 수 없어.'
 if(/[×*]|곱하기/.test(q))return '합계 '+(q.includes('원')?won(x*y):num(x*y))
 if(/%|퍼센트/.test(q)){
 let change=x*y/100,down=/내리|떨어|하락|할인|감소/.test(q),up=/오르|오를|상승|인상|증가/.test(q)
 let format=q.includes('원')?won:num
 return format(x)+'의 '+y+'%는 '+format(change)+'이야.'+(up||down?'\n변동 후 '+format(x+(down?-change:change)):'')
 }
}
async function api(path){
 const r=await fetch('https://api.upbit.com/v1/'+path,{signal:AbortSignal.timeout(9500)})
 if(!r.ok)throw Error()
 const a=await r.json()
 if(!a.length)throw Error()
 return a
}
function ema(a,n){
 let last=a[0];return a.map(x=>last+=(x-last)*2/(n+1))
}
function indicator(d,k){
 let closes=d.map(x=>x.trade_price).reverse(),last=closes.at(-1)
 if(d.length<35)throw Error()
 if(k===6)return '7개 일봉 전 종가 대비 '+pct((last/closes.at(-8)-1)*100)
 if(k===7)return '7일선 '+won(closes.slice(-7).reduce((a,b)=>a+b)/7)
 if(k===10)return '직전 완료 일봉 거래량 변화 '+(d[2].candle_acc_trade_volume?pct((d[1].candle_acc_trade_volume/d[2].candle_acc_trade_volume-1)*100):'계산 불가')
 if(k===8){
 let u=0,v=0
 for(let i=1;i<closes.length;i++){const dx=closes[i]-closes[i-1];u=(u*Math.min(i-1,13)+Math.max(dx,0))/Math.min(i,14);v=(v*Math.min(i-1,13)+Math.max(-dx,0))/Math.min(i,14)}
 return 'RSI(14) '+(u+v?(100*u/(u+v)).toFixed(2):'변동 없음')+'\n70과 30은 참고선이고 반전을 보장하지 않아.'
 }
 let slow=ema(closes,26),diff=ema(closes,12).map((v,i)=>v-slow[i])
 return 'MACD(12, 26) '+num(diff.at(-1))+'\n시그널(9) '+num(ema(diff,9).at(-1))
}
function clock(t){return new Date(t).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})+' KST'}
async function quote(code,k,q){
 if(k<0){
 const all=await api('ticker/all?quote_currencies=KRW')
 const fresh=all.filter(d=>Math.abs(Date.now()-d.trade_timestamp)<900000)
 if(!fresh.length)throw Error()
 return '원화 마켓 · 전일 대비 '+(k===-1?'상승':'하락')+' 상위\n'+fresh.filter(d=>d.signed_change_rate*(k===-1?1:-1)>0).sort((a,b)=>(a.signed_change_rate-b.signed_change_rate)*k).slice(0,5).map((d,i)=>(i+1)+'. '+d.market.slice(4)+'   '+pct(100*d.signed_change_rate)).join('\n')+'\n최근 15분 내 체결 종목 · 조회 '+clock(Date.now())
 }
 let market='KRW-'+code,[d]=await api('ticker?markets='+market)
 if(Math.abs(Date.now()-d.trade_timestamp)>900000)throw Error()
 let p=d.trade_price,body=''
 let m=q.replace(/,/g,'').match(/(\d+(?:\.\d+)?)\s*(만|천|억)?원/),n=q.match(/(\d+(?:\.\d+)?)\s*개/)
 if(m&&/몇|얼마|환산|살/.test(q))body='약 '+num(+m[1]*({만:1e4,천:1e3,억:1e8}[m[2]]||1)/p)+' '+code+' (수수료 제외)'
 else if(n)body=n[1]+'개 ≈ '+won(+n[1]*p)+' (수수료 제외)'
 else if(k>=6)body=indicator(await api('candles/days?market='+market+'&count=150'),k)+'\n일봉 기준'+(k===10?'':' · 진행 중인 봉 포함')
 else{
 let rows=['전일 대비 '+pct(d.signed_change_rate*100),'고가 '+won(d.high_price),'저가 '+won(d.low_price),'24시간 거래량 '+num(d.acc_trade_volume_24h)+' '+code,'24시간 거래대금 '+won(Math.round(d.acc_trade_price_24h))]
 body=k?rows[k-1]:rows.join('\n')
 }
 return code+' / KRW   '+won(p)+'\n'+body+'\n체결 '+clock(d.trade_timestamp)
}
let memory={fav:[],history:[],miss:[],nick:'',coin:'BTC'}
try{Object.assign(memory,JSON.parse(localStorage.quaChat||'{}'))}catch{}
const persist=()=>{try{localStorage.quaChat=JSON.stringify(memory)}catch{}}
const field=$('#ai input'),stage=$('#ai .scene')
let session=0,topic=null
const create=(tag,text='',cls='')=>{const node=document.createElement(tag);node.className=cls;node.textContent=text;return node}
function button(label,fn,cls=''){
 const b=create('button',label,cls);b.type='button';b.onclick=fn;return b
}
function face(i){
 let x=create('span','','mood')
 x.style.backgroundPosition=(i%4*100/3)+'% '+(Math.floor(i/4)*25)+'%'
 return x
}
function toolbar(){
 const bar=create('div','','tools')
 for(let [label,fn] of [['질문 목록',qaMenu],['최근 질문',()=>library('history')],['즐겨찾기',()=>library('fav')],['설정',settings]])bar.append(button(label,fn))
 return bar
}
function resetPanel(){
 ai.classList.remove('chatting')
 log.replaceChildren();log.scrollTop=0

}
function welcome(){
 dismissAnswer();field.value='';resetPanel();topic=null
 let hr=new Date().getHours(),greet=hr<6?'늦은 시간에도 반가워!':hr<11?'좋은 아침이야!':hr<17?'오늘은 뭐가 궁금해?':'오늘 하루 어땠어?'
 log.append(create('h3',(memory.nick?memory.nick+', ':'')+greet),create('small','사전 문답 · 업비트 시세 · 계산기'))
 grid()
 log.append(create('h3','추천 질문'))
 list(['비트 얼마야?','한일전 예상','내 MQP','참여 방법'])
 if(memory.history.length)log.append(create('h3','지난 질문'),button(memory.history[0],()=>ask(memory.history[0]),'question'))
}
function grid(){
 const div=create('div','','groups')
 ;[0,1,4,5].forEach(i=>{let b=button(groups[i],()=>qaMenu(i));b.prepend(face(i));div.append(b)})
 log.append(div)
}
function list(arr){
 for(let q of arr)log.append(button(q,()=>ask(q),'question'))
}
function qaMenu(c){
 resetPanel()
 if(typeof c!=='number'){log.append(create('h3','카테고리를 선택해 줘'));grid();return}
 log.append(create('h3',groups[c]+' 질문'))
 let arr=bank.filter(x=>x.c===c).map(x=>x.q)
 if(c===0)arr=['상승률 순위','하락률 순위',...coins.map(x=>x[1]+' 현재가'),...arr]
 list([...new Set(arr)])
}
function library(key){
 resetPanel()
 log.append(create('h3',key==='fav'?'즐겨찾기':'최근 질문'))
 if(!memory[key].length)log.append(create('p','저장된 질문이 없어. 답변 아래 별을 누르면 즐겨찾기에 담을 수 있어.'))
 list(memory[key])
}
function settings(){
 resetPanel()
 const name=create('input');name.maxLength=14;name.placeholder='닉네임';name.value=memory.nick
 const select=create('select')
 coins.forEach(([code,n])=>select.add(new Option(n,code,false,memory.coin===code)))
 log.append(create('h3','큐아 설정'),create('p','닉네임과 관심 코인'),name,select,button('저장',()=>{memory.nick=name.value.trim();memory.coin=select.value;persist();welcome()},'primary'),create('p','최근 질문 20개, 미인식 질문 20개와 즐겨찾기는 이 브라우저에만 저장돼. 개인 정보는 입력하지 마. 시세 조회는 업비트에 종목 코드만 보내.'),button('대화 기록과 설정 삭제',()=>{if(confirm('큐아 대화 기록과 설정을 지울까?')){memory={history:[],miss:[],fav:[],coin:'BTC',nick:''};persist();welcome()}}),create('h3','답을 찾지 못한 질문'))
 list(memory.miss)
}
function similar(s){
 const initial=v=>[...v].map(c=>'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor((c.charCodeAt(0)-44032)/588)]||c).join('')
 const grams=v=>new Set([...v].slice(1).map((c,i)=>v[i]+c))
 const g=grams(s)
 return entries.map(b=>{
 let best=0
 for(let k of b.aliases){
 let v=norm(k),h=grams(v)
 if(!v)continue
 let score=s===initial(v)&&s.length>=2?1:2*[...h].filter(x=>g.has(x)).length/(g.size+h.size||1)
 if(v.length>=2&&s.includes(v))score=Math.max(score,.62+v.length/Math.max(1,s.length)*.34)
 best=Math.max(score,best)
 }
 return {b,best}
 }).sort((a,b)=>b.best-a.best)
}
function classify(q){
 const s=norm(q),hit=phrases.get(s)
 if(hit?.a)return hit
 if(hit?.code)return hit
 if(/상승률|하락률|급등|급락/.test(s)&&/순위|1위|상위|랭킹|급등|급락/.test(s))return {code:'',k:/하락|급락/.test(s)?-2:-1}
 let code=coins.flatMap(([code,...a])=>[code,...a].map(w=>[code,norm(w)])).sort((a,b)=>b[1].length-a[1].length).find(([,v])=>s.includes(v))?.[0]
 let k=[/어제|전일|등락률/,/고가|최고가/,/저가|최저가/,/거래량/,/거래대금/,/7일|일주일/,/이평|이동평균|7일선/,/rsi/,/macd/,/거래량변화/].findIndex(r=>r.test(s))+1
 if(/7일|일주일/.test(s))k=6
 if(/거래량변화/.test(s))k=10
 if(/이동평균|이평|7일선/.test(s))k=7
 if(/내일|미래|추천|오를까|살까|팔까|전망|예측|뉴스|언제|역대/.test(s)&&code)return {c:0,f:17,a:'미래 가격이나 뉴스를 확인할 수는 없어. 현재 시세와 최근 일봉은 보여줄 수 있어.'}
 if(/mqx|mqp/.test(s)&&/시세|가격|얼마/.test(s))return {c:4,f:4,a:'MQX 실시간 가격과 MQP 교환 비율은 연결되지 않았어.'}
 if(code||(/시세|현재가|새로고침|관심코인/.test(s)&&!s.includes('mqx'))||k&&topic&&s.length<15)return {code:code||(s.includes('관심코인')?memory.coin:topic||memory.coin),k}
 let result=calc(q)
 if(result)return {a:result,c:9,f:9}
 if(/한국.*일본|일본.*한국|한일전/.test(s))return bank.find(b=>b.q==='한일전 예상')
 if(/뉴스|속보|대통령|실시간경기/.test(s))return {c:2,f:2,a:'라이브 뉴스는 연결되지 않았어. 아래에서 직접 검색할 수 있어.',news:true}
 if(/오늘.*경기|축구.*예상/.test(s))return bank.find(b=>b.q==='한일전 예상')
 let near=similar(s)
 if(near[0].best>=.68)return near[0].b
 return {c:8,f:17,unknown:true,a:'아직 이 질문에 맞는 답을 찾지 못했어. 아래 질문은 어때?',suggest:near.filter(x=>x.best>.18).slice(0,3).map(x=>x.b.q)}
}
function remember(key,q){memory[key]=[q,...memory[key].filter(x=>x!==q)].slice(0,20);persist()}
async function ask(q){
 q=q.trim()
 if(!q)return
 let id=++session
 field.blur();field.value=''
 ai.classList.remove('busy');stopChatter();reply.hidden=false;more.hidden=true;replyTools.replaceChildren()
 remember('history',q)
 const item=classify(q),box=create('div','최신 시세를 확인하고 있어…','answerText')
 replyBody.replaceChildren(box);replyBody.scrollTop=0
 let suggestions=[],link
 if(item.code!==undefined){
  ai.classList.add('busy')
  topic=item.code||topic
  try{box.textContent=await quote(item.code,item.k,q)}
  catch{box.textContent='업비트에서 최신 데이터를 확인하지 못했어. 잠시 후 다시 시도하거나 원문을 확인해 줘.'}
  if(id!==session)return
  ai.classList.remove('busy')
  link=create('a','출처 · 업비트 ↗');link.href='https://upbit.com/exchange?code=CRIX.UPBIT.KRW-'+(item.code||'BTC');link.target='_blank';link.rel='noopener'
  suggestions=[q,item.code==='ETH'?'비트코인은?':'이더리움은?',(topic||'BTC')+' 7일 등락률']
 }else{

  if(item.news){link=create('a','Google 뉴스에서 검색 ↗');link.href='https://news.google.com/search?hl=ko&gl=KR&ceid=KR:ko&q='+encodeURIComponent(q);link.target='_blank';link.rel='noopener'}
  if(item.unknown)remember('miss',q)
  box.textContent=fill(item.a)
  suggestions=item.suggest?.length?item.suggest:item.c===8?['하트','춤춰','안경 써']:bank.filter(x=>x.c===item.c&&x!==item).slice(0,3).map(x=>x.q)
 }

 if(link)box.append(link)
 const star=button('',()=>{memory.fav=memory.fav.includes(q)?memory.fav.filter(v=>v!==q):[q,...memory.fav];persist();updateStars()},'star')
 star.dataset.question=q;replyTools.append(star);updateStars()
 const follow=create('div','','follow')
 suggestions.forEach(v=>follow.append(button(v===q?'새로고침':v,()=>ask(v))))
 replyTools.append(follow)
 replyBody.scrollTop=0;checkMore()

}
function updateStars(){replyTools.querySelectorAll('.star').forEach(b=>b.textContent=memory.fav.includes(b.dataset.question)?'★ 저장됨':'☆ 즐겨찾기')}

log.before(toolbar())
$('#ai form').onsubmit=e=>{e.preventDefault();ask(field.value)}

const frame=stage.querySelector('.stage')
const lines=[
 '안녕, 난 큐아야. 질문이 있으면 얼마든지 물어봐!',
 '오늘 비트코인 시세는… 어디 보자…',
 '오늘 MQX 차트는 어떨까?',
 '역시 아침에는 모닝커피가 최고야!',
 '컴퓨터를 더 좋은 걸로 바꿀까…?',
 '오늘 데일리 체크인 했어?',
 'MQP를 모으자 모으자! 화이팅!',
 '나는 비트코인보다 MQX를 더 좋아해!',
 '나도 베팅을 한번 해볼까나~',
 '나는 파란색과 민트색이 제일 좋아!',
 '민트초코 좋아해??',
 '큐아는 톡톡 타격감이 좋은 키보드가 좋아',
 'MQX로고 너무 이쁘지않아? 내스타일이야!'
]
const speech=create('div','','speech')
speech.setAttribute('aria-hidden','true')
frame.append(create('div','','sip'),create('div','','atmosphere'),speech)
let changeTimer,speechTimer,periodIndex=1,bag=[]
const reply=create('div','','speech reply')
const replyBody=create('div','','answerBody')
const replyTools=create('div','','replyTools')
const closeReply=button('×',dismissAnswer,'closeReply')
closeReply.setAttribute('aria-label','답변 닫기')
replyBody.setAttribute('aria-live','polite')
replyBody.tabIndex=0
const more=button('아래로 더 보기 ↓',()=>replyBody.scrollBy({top:replyBody.clientHeight*.75,behavior:'smooth'}),'moreReply')
function checkMore(){more.hidden=replyBody.scrollHeight-replyBody.clientHeight-replyBody.scrollTop<2}
reply.append(closeReply,replyBody,more)
replyBody.addEventListener('scroll',checkMore)
new ResizeObserver(checkMore).observe(replyBody)
frame.append(reply)
log.before(replyTools)
function dismissAnswer(){
 session++
 reply.hidden=true;replyTools.replaceChildren()
 ai.classList.remove('busy')
 waitForIdle()
}
function stopChatter(){
 clearTimeout(speechTimer)
 speech.hidden=true
}
function waitForIdle(){
 stopChatter()
 if(ai.open&&!document.hidden&&reply.hidden)speechTimer=setTimeout(saySomething,4000)
}
function saySomething(){
 if(!ai.open||document.hidden||!reply.hidden||field.value.trim()||ai.querySelector('input:focus,select:focus'))return
 if(!bag.length)bag=lines.filter(v=>v!==speech.textContent)
 speech.textContent=bag.splice(Math.floor(Math.random()*bag.length),1)[0]
 speech.hidden=false
 speechTimer=setTimeout(waitForIdle,5000)
}
for(const event of ['input','focusin','focusout','pointerdown','keydown','wheel'])ai.addEventListener(event,waitForIdle,{passive:true})
log.addEventListener('scroll',waitForIdle,{passive:true})
welcome()
const cels=create('div','','cels'),hopper=create('div','','hopper'),fold=create('div','','curtainFold')
frame.insertBefore(cels,speech)
frame.insertBefore(hopper,speech)
frame.insertBefore(fold,speech)
let cue,finishCue
function cancelCue(){
 clearTimeout(cue);clearTimeout(finishCue)
 delete frame.dataset.action
}
function cueScene(index){
 cancelCue()
 if(index===2||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const [action,length]=[['rest',3200],['hop',1120],null,['tuck',2300]][index]
 function start(){
  frame.dataset.action=action
  finishCue=setTimeout(()=>delete frame.dataset.action,length)
 }
 cue=setTimeout(()=>{
  start()
  if(index!==3)cue=setTimeout(start,index===1?18000:12000+Math.random()*3000)
 },5500+Math.random()*(index===1?1800:4200))
}

function setScene(index){
 cueScene(index)
 periodIndex=index
 frame.dataset.time=['morning','day','evening','night'][index]
 frame.setAttribute('aria-label',['아침 침대에서 노트북을 쓰는 큐아','오퍼레이팅 룸에서 일하는 큐아','노을 진 카페에서 커피를 마시는 큐아','별이 빛나는 밤 책상 앞의 큐아'][index])
}
function runScenes(){
 clearInterval(changeTimer);stopChatter();cancelCue()
 if(!ai.open||document.hidden)return
 const h=new Date().getHours()
 setScene(h<6||h>=21?3:h<11?0:h<17?1:2)
 saySomething()

 changeTimer=setInterval(()=>setScene((periodIndex+1)%4),30000)
}
new MutationObserver(runScenes).observe(ai,{attributes:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',runScenes)
