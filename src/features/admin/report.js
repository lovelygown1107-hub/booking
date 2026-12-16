// 병원 관리자 화면 · 예약 통계
// 「최근 24시간 예약」 카드에 들어갈 숫자를 셉니다.

import { CANCEL_DEADLINE_HOURS } from "../../config/policy.js";
import { hoursUntilVisit } from "../booking/cancel.js";
import { isConfirmed } from "../booking/confirm.js";

const RECENT_WINDOW_HOURS = 24;
const HOUR = 1000 * 60 * 60;

export function recentBookingCount(bookings, now) {
  const from = now - RECENT_WINDOW_HOURS * HOUR;
  return bookings.filter((b) => b.createdAt >= from).length;
}

export function recentCancelCount(bookings, now) {
  const from = now - RECENT_WINDOW_HOURS * HOUR;
  return bookings.filter((b) => b.cancelledAt && b.cancelledAt >= from).length;
}

// 취소 마감이 지났는데 참석 확인이 없는 예약 (직원 목록의 「미확인」)
// 예약은 유지하고 자동 취소하지 않습니다. 진료 시각이 지난 예약은 뺍니다. (PRD.md REQ-03 · 임의 가정값)
export function unconfirmedAfterDeadline(bookings, now) {
  return bookings.filter(
    (b) =>
      !b.cancelledAt &&
      !isConfirmed(b) &&
      b.visitAt > now &&
      hoursUntilVisit(b.visitAt, now) <= CANCEL_DEADLINE_HOURS
  );
}