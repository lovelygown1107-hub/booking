// 내 예약 목록 화면
// 다가오는 예약을 카드로 보여 주고, 취소할 수 있는 예약에는 배지를 붙입니다.
// 참석 확인한 예약에는 「확인됨」 배지를, 취소 마감이 지난 예약에는 취소 버튼 대신 안내를 보여 줍니다.

import { canCancel } from "./cancel.js";
import { isConfirmed } from "./confirm.js";
import { t } from "../../i18n/index.js";

export function MyBookings({ bookings, now }) {
  if (bookings.length === 0) {
    return { empty: true, message: t("list.empty") };
  }

  const cards = bookings.map((booking) => {
    const cancelable = canCancel(booking.visitAt, now);
    return {
      id: booking.id,
      title: booking.hospital,
      subtitle: booking.visitAtText,
      badge: cancelable ? t("list.badge_cancelable") : null,
      confirmedBadge: isConfirmed(booking) ? t("list.badge_confirmed") : null,
      // 마감 후에는 취소 버튼을 숨기고 안내 문구를 보여 줍니다. (PRD.md REQ-05 · 임의 가정값)
      action: cancelable ? t("list.cancel_button") : null,
      closedNotice: cancelable ? null : t("list.closed"),
    };
  });

  return { empty: false, cards };
}