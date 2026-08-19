import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import type { Lang } from "../../data/menu";
import { business } from "../../config/business";
import {
  reservationMessage,
  whatsappReservationUrl,
  type Reservation,
} from "../../services/reservation";
const initial: Reservation = {
  name: "",
  phone: "",
  date: "",
  time: "",
  guests: 2,
  wishes: "",
  channel: "whatsapp",
};
export function ReservationSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { t, i18n } = useTranslation();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const change = (key: keyof Reservation, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const selected = new Date(`${form.date}T00:00:00`);
    const next: Record<string, string> = {};
    for (const key of ["name", "phone", "date", "time"] as const)
      if (!form[key]) next[key] = t("reservation.required");
    if (form.date && selected < now) next.date = t("reservation.past");
    if (
      !Number.isInteger(Number(form.guests)) ||
      form.guests < 1 ||
      form.guests > 50
    )
      next.guests = t("reservation.positive");
    setErrors(next);
    if (Object.keys(next).length) return;
    const message = reservationMessage(form, i18n.language.slice(0, 2) as Lang);
    let copied = false;
    try {
      await navigator.clipboard.writeText(message);
      copied = true;
      toast.success(
        form.channel === "instagram"
          ? t("reservation.igCopied")
          : t("reservation.copied"),
      );
    } catch {
      toast.error(t("reservation.copyFailed"));
    }
    if (form.channel === "whatsapp")
      window.open(
        whatsappReservationUrl(message),
        "_blank",
        "noopener,noreferrer",
      );
    else window.open(business.instagramDirect, "_blank", "noopener,noreferrer");
    if (copied || form.channel === "whatsapp") onOpenChange(false);
  };
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog">
          <Dialog.Title>{t("reservation.title")}</Dialog.Title>
          <Dialog.Description>{t("reservation.intro")}</Dialog.Description>
          <Dialog.Close className="dialog-close" aria-label="Close">
            <X />
          </Dialog.Close>
          <form onSubmit={submit} noValidate>
            {(["name", "phone", "date", "time"] as const).map((k) => (
              <label key={k}>
                {t(`reservation.${k}`)}
                <input
                  type={
                    k === "date" || k === "time"
                      ? k
                      : k === "phone"
                        ? "tel"
                        : "text"
                  }
                  value={form[k]}
                  onChange={(e) => change(k, e.target.value)}
                  aria-invalid={!!errors[k]}
                  aria-describedby={errors[k] ? `${k}-error` : undefined}
                />
                {errors[k] && (
                  <span id={`${k}-error`} className="error">
                    {errors[k]}
                  </span>
                )}
              </label>
            ))}
            <label>
              {t("reservation.guests")}
              <input
                type="number"
                min="1"
                max="50"
                value={form.guests}
                onChange={(e) => change("guests", Number(e.target.value))}
              />
              {errors.guests && <span className="error">{errors.guests}</span>}
            </label>
            <label className="full">
              {t("reservation.wishes")}
              <textarea
                value={form.wishes}
                onChange={(e) => change("wishes", e.target.value)}
              />
            </label>
            <fieldset className="full">
              <legend>{t("reservation.channel")}</legend>
              <label>
                <input
                  type="radio"
                  checked={form.channel === "whatsapp"}
                  onChange={() => change("channel", "whatsapp")}
                />{" "}
                WhatsApp
              </label>
              <label>
                <input
                  type="radio"
                  checked={form.channel === "instagram"}
                  onChange={() => change("channel", "instagram")}
                />{" "}
                Instagram
              </label>
            </fieldset>
            <button className="button primary full" type="submit">
              {t("reservation.send")}
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
