import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../app/App";
import { business } from "../config/business";
import { delivery } from "../data/delivery";
import {
  reservationMessage,
  whatsappReservationUrl,
} from "../services/reservation";
import "../i18n";
const view = (route = "/pl") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
describe("VAZI application", () => {
  test.each([
    ["/pl", "Gorące serce Gruzji w Warszawie", "pl"],
    ["/en", "The warm heart of Georgia in Warsaw", "en"],
    ["/ru", "Горячее сердце Грузии в Варшаве", "ru"],
  ])("localized route %s", async (route, title, lang) => {
    view(route);
    expect(
      await screen.findByRole("heading", { name: title }),
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe(lang);
  });
  test("menu filters and verified prices", async () => {
    view();
    const user = userEvent.setup();
    await user.click(screen.getByRole("tab", { name: "Chinkali" }));
    expect(screen.getAllByText("Chinkali z mięsem, 3 szt.").length).toBeGreaterThan(0);
    expect(screen.getAllByText("35 zł").length).toBeGreaterThan(0);
  });
  test("delivery links are exact and safe", () => {
    view();
    for (const d of delivery) {
      const links = screen.getAllByRole("link", { name: new RegExp(d.name) });
      expect(links.some((x) => x.getAttribute("href") === d.url)).toBe(true);
      expect(
        links.find((x) => x.getAttribute("href") === d.url),
      ).toHaveAttribute("target", "_blank");
    }
  });
  test("contact links and creator credit", () => {
    view();
    expect(
      screen.getAllByRole("link", { name: business.phone })[0],
    ).toHaveAttribute("href", business.phoneHref);
    expect(
      screen.getByRole("link", { name: "Designed & Developed by @ant0niy07" }),
    ).toHaveAttribute("href", "https://instagram.com/ant0niy07");
    expect(document.querySelector('a[href="#"]')).not.toBeInTheDocument();
  });
  test("recommendation changes", async () => {
    view();
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Dla rodziny" }));
    expect(document.querySelector(".recommend-result")).toHaveTextContent("Medok");
  });
  test("FAQ is accessible", async () => {
    view();
    const user = userEvent.setup();
    const button = screen.getByRole("button", {
      name: /Czy jest dostępne jedzenie/,
    });
    expect(button).toHaveAttribute("aria-expanded", "false");
    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/dania na wynos/)).toBeInTheDocument();
  });
  test("reservation opens and closes with Escape", async () => {
    view();
    const user = userEvent.setup();
    await user.click(
      screen.getAllByRole("button", { name: "Zarezerwuj stolik" })[0],
    );
    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).getByText(/wymaga jej potwierdzenia/),
    ).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
describe("reservation message", () => {
  const data = {
    name: "Anna",
    phone: "123",
    date: "2027-01-02",
    time: "18:00",
    guests: 3,
    wishes: "okno",
    channel: "whatsapp" as const,
  };
  test("is structured and localized", () => {
    const m = reservationMessage(data, "pl");
    expect(m).toContain("VAZI Kuchnia Gruzińska");
    expect(m).toContain("Liczba gości: 3");
    expect(m).toContain("Język źródłowy: PL");
  });
  test("WhatsApp URL contains encoded message", () => {
    const m = reservationMessage(data, "en");
    expect(whatsappReservationUrl(m)).toBe(
      `https://wa.me/48729534368?text=${encodeURIComponent(m)}`,
    );
  });
});
