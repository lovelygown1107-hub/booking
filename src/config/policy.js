// 예약 정책 값
// 서비스 규칙을 숫자로 정해 두는 곳입니다. 화면과 알림은 여기 값을 가져다 씁니다.

// 진료 몇 시간 전까지 앱에서 예약을 취소할 수 있는지
export const CANCEL_DEADLINE_HOURS = 24;

// 한 사람이 동시에 잡아 둘 수 있는 예약 수
export const MAX_ACTIVE_BOOKINGS = 3;

// 노쇼가 몇 번 쌓이면 예약을 제한하는지
export const NO_SHOW_LIMIT = 2;

// 첫 진료 안내를 진료 몇 시간 전에 보내는지
// 임의 가정값(PRD.md Q1). 취소 마감(CANCEL_DEADLINE_HOURS)보다 먼저여야 환자가 안내를 받고 앱에서 취소할 수 있습니다.
export const REMINDER_FIRST_HOURS = 48;

// 참석 확인이 없는 예약에만 보내는 2차 안내를 진료 몇 시간 전에 보내는지
// 임의 가정값(PRD.md Q5). 취소 마감보다 먼저여야 합니다.
export const REMINDER_SECOND_HOURS = 26;