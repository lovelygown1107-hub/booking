// 참석 확인
// 진료 안내를 받은 환자가 앱에서 「참석 확인」을 누르면 예약을 확인됨으로 표시합니다.
// 취소 마감 이후에는 확인할 수 없습니다. (PRD.md REQ-02 · 임의 가정값)

import { canCancel } from "./cancel.js";

// 참석 확인 시각이 있으면 확인된 예약입니다.
export function isConfirmed(booking) {
  return Boolean(booking.confirmedAt);
}

// 취소하지 않았고, 아직 확인하지 않았고, 취소 마감 전이면 확인할 수 있습니다.
export function canConfirm(booking, now) {
  return !booking.cancelledAt && !isConfirmed(booking) && canCancel(booking.visitAt, now);
}

// 확인된 새 예약 객체를 돌려줍니다. 원본은 바꾸지 않습니다.
export function confirmBooking(booking, now) {
  if (!canConfirm(booking, now)) {
    throw new Error("참석 확인할 수 없는 예약입니다.");
  }
  return { ...booking, confirmedAt: now };
}