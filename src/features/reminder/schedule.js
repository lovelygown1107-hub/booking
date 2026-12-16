// 진료 리마인드 알림
// 첫 안내는 진료 REMINDER_FIRST_HOURS 시간 전, 참석 확인이 없는 예약에는 REMINDER_SECOND_HOURS 시간 전에 한 번 더 보냅니다.
// 두 시점 모두 취소 마감(CANCEL_DEADLINE_HOURS)보다 앞서므로 환자는 안내를 받은 뒤 앱에서 취소할 수 있습니다.
// 문자 내용은 templates/sms/reminder.txt 를 씁니다. (PRD.md REQ-01 · 임의 가정값)

import { REMINDER_FIRST_HOURS, REMINDER_SECOND_HOURS } from "../../config/policy.js";
import { isConfirmed } from "../booking/confirm.js";

const HOUR = 1000 * 60 * 60;

// 첫 안내 발송 시각
export function reminderSendAt(visitAt) {
  return visitAt - REMINDER_FIRST_HOURS * HOUR;
}

// 2차 안내 발송 시각
export function secondReminderSendAt(visitAt) {
  return visitAt - REMINDER_SECOND_HOURS * HOUR;
}

// 2차 안내는 참석 확인도 취소도 하지 않은 예약에만 보냅니다.
export function needsSecondReminder(booking) {
  return !booking.cancelledAt && !isConfirmed(booking);
}

export function reminderTemplate() {
  return "templates/sms/reminder.txt";
}