// 예약 상세 화면
// 병원·진료과·시간을 보여 주고, 아래쪽에 참석 확인 · 취소 버튼과 안내 문구를 둡니다.

import { CANCEL_DEADLINE_HOURS } from "../../config/policy.js";
import { canCancel, hoursUntilVisit } from "./cancel.js";
import { canConfirm, isConfirmed } from "./confirm.js";
import { t } from "../../i18n/index.js";

export function BookingDetail({ booking, now, onCancel, onConfirm }) {
  const cancelable = canCancel(booking.visitAt, now);
  const hoursLeft = Math.floor(hoursUntilVisit(booking.visitAt, now));

  // 취소 마감까지 남은 시간 안내
  const hoursToDeadline = hoursLeft - CANCEL_DEADLINE_HOURS;
  const deadlineText = cancelable
    ? t("cancel.deadline_left", { hours: hoursToDeadline })
    : t("cancel.blocked");

  const confirmable = canConfirm(booking, now);

  return {
    title: booking.hospital,
    badge: isConfirmed(booking) ? t("list.badge_confirmed") : null,
    rows: [
      { label: "진료과", value: booking.department },
      { label: "진료 일시", value: booking.visitAtText },
    ],
    notice: t("cancel.notice"),
    helper: deadlineText,
    // 참석 확인 버튼은 확인할 수 있을 때만 보입니다.
    confirmButton: confirmable
      ? { label: t("confirm.button"), onPress: onConfirm }
      : null,
    // 마감 후에는 병원 전화번호가 있을 때만 전화 버튼을 보입니다. (번호 데이터 유무는 확인 필요)
    callButton:
      !cancelable && booking.hospitalPhone
        ? { label: t("cancel.call_button"), phone: booking.hospitalPhone }
        : null,
    button: {
      label: t("cancel.button"),
      disabled: !cancelable,
      onPress: cancelable ? onCancel : null,
    },
  };
}