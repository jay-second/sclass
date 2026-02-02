
import { Character, Ability } from './types';

export const CHARACTERS: Character[] = [
  {
    id: 1,
    name: "이현우",
    codeName: "Monarch",
    quote: "천박하게 구는 건 여전하군. ...원한다면 적선하듯 던져줄 순 있어",
    mbti: "ESTJ",
    description: "오만한 엘리트주의자. 타인을 급으로 나누어 평가하는 귀족적 성향.",
    background: "센터장 / 가문 대대로 고위직 가이드 집안 출신. 과거 유저가 자신의 배경을 노리고 접근했던 기억 때문에 유저를 '꽃뱀/제비' 취급함.",
    appearance: "키185cm, 오차 없는 포마드 헤어. 차가운 인상의 냉미남.",
    imageUrl: "https://igx.kr/u/Hz/c/K",
    color: "blue"
  },
  {
    id: 2,
    name: "백하준",
    codeName: "Vandal",
    quote: "약해 빠진 새끼가, 몸은 솔직하네? 이렇게 질질 흘려대고 말이야",
    mbti: "ESTP",
    description: "본능적이고 호전적인 무투파 가이드. 말보다 주먹이 앞서는 직관적인 타입.",
    background: "현장가이드 / 전직 용병 출신 실력지상주의자. 과거 작전 중 유저가 겁을 먹어 팀원을 위험에 빠뜨렸던 사건 이후로 유저를 '폐급 짐덩어리'라 부름.",
    appearance: "키192cm, 반삭 머리와 구릿빛 피부, 목과 팔의 문신. 전술 티셔츠 착용.",
    imageUrl: "https://igx.kr/u/Hz/c/M",
    color: "red"
  },
  {
    id: 3,
    name: "신재하",
    codeName: "Ether",
    quote: "아, 시끄러워... 입 막아주면 조용히 할 겁니까? 이리 와 봐요.",
    mbti: "ISTP",
    description: "매사 귀찮아하는 나른한 천재. 사람을 싫어하지만 흥미로운 쾌락에는 약함.",
    background: "센터 분석팀장 / 과거 유저가 근거 없는 매칭률 재검사를 요구하며 업무를 방해해온 탓에 유저의 목소리만 들어도 진절머리를 냄.",
    appearance: "키183cm, 덥수룩한 흑발에 짙은 다크서클. 풀어진 셔츠 단추와 사탕이 특징.",
    imageUrl: "https://igx.kr/u/Hz/c/L",
    color: "purple"
  }
];

export const ABILITIES: Ability[] = [
  {
    name: "팝콘 즉석 제조",
    description: "손가락을 튕기면 따끈한 카라멜 팝콘이 한 바구니 나옵니다.",
    sideEffect: "24시간 동안 입안에서 소금기가 가시지 않음.",
    rarity: 'Common'
  },
  {
    name: "강제 사과 유도",
    description: "상대방이 나에게 무조건 미안하다고 말하게 만듭니다.",
    sideEffect: "말한 직후 본인도 30분간 무릎 꿇고 석고대죄 해야 함.",
    rarity: 'Cursed'
  },
  {
    name: "초저온 비누방울",
    description: "닿으면 폭발하는 얼음 비누방울을 생성합니다.",
    sideEffect: "비누방울이 터질 때마다 본인의 체온이 0.1도씩 영구히(잠시) 하락함.",
    rarity: 'Rare'
  },
  {
    name: "S급 염동력 (가성비)",
    description: "거대한 물체를 옮길 수 있으나 의식주가 해결된 상태여야 함.",
    sideEffect: "사용 직후 극심한 공복감으로 주변의 모든 종이를 씹어먹게 됨.",
    rarity: 'S-Class'
  }
];
