// Facts only from veon/client.json and design/concept.md. Nothing invented: no prices, metrics, reviews or certificates.
export interface Phone { display: string; tel: string; }

const phone = (display: string): Phone => ({ display, tel: "+" + display.replace(/\D/g, "") });

export const EMAIL = "mida@mida.kiev.ua";
export const EMAIL_2 = "info@mida.kiev.ua";
export const ADDRESS = { postal: "03065", city: "м. Київ", street: "просп. Любомира Гузара, 38а" };

export const PHONES = {
  equipment: phone("+38 (044) 497-35-84"),
  equipment2: phone("+38 (044) 497-35-63"),
  consumables: phone("+38 (044) 497-35-34"),
  service: phone("+38 (068) 528-02-33"),
  managers: [
    phone("+38 (068) 528-02-31"),
    phone("+38 (068) 528-02-34"),
    phone("+38 (068) 201-32-23"),
    phone("+38 (067) 487-77-81"),
  ],
};

const BODY = "Організація, місто:\nМодель або тип апарата:\nКількість:\nКонтактний телефон:\n";

export function mailto(subject: string, body = BODY): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const SERVICE_BODY = "Організація, місто:\nАпарат і модель:\nОпис несправності:\nКонтактний телефон:\n";
export const DEALER_BODY = "Компанія, регіон:\nЯкі напрями цікавлять:\nКонтактний телефон:\n";

export const NOTE = "Розділ у розробці";

export interface Channel {
  id: string;
  name: string;
  kind: "tel" | "mail";
  primary: string;
  href: string;
  reserve?: Phone[];
  hint: string;
  anchor: string;
  anchorLabel: string;
}

export const CHANNELS: Channel[] = [
  {
    id: "equipment",
    name: "Обладнання",
    kind: "tel",
    primary: PHONES.equipment.display,
    href: `tel:${PHONES.equipment.tel}`,
    reserve: [PHONES.equipment2],
    hint: "Запит ціни і підбір. Підготуйте модель або тип апарата, кількість і назву закладу.",
    anchor: "#diagnostics",
    anchorLabel: "Асортимент",
  },
  {
    id: "consumables",
    name: "Витратні матеріали",
    kind: "tel",
    primary: PHONES.consumables.display,
    href: `tel:${PHONES.consumables.tel}`,
    hint: "Гелі, термопапір, електроди. Підготуйте назву матеріалу, кількість і адресу доставки.",
    anchor: "#consumables",
    anchorLabel: "Витратні",
  },
  {
    id: "service",
    name: "Сервіс і ремонт",
    kind: "tel",
    primary: PHONES.service.display,
    href: `tel:${PHONES.service.tel}`,
    hint: "Ремонт, пусконалагодження, обслуговування. Підготуйте назву апарата і опис несправності.",
    anchor: "#service",
    anchorLabel: "Сервіс",
  },
  {
    id: "dealers",
    name: "Дилерам",
    kind: "mail",
    primary: EMAIL,
    href: mailto("Співпраця з дилером", DEALER_BODY),
    hint: "Умови співпраці та договір надішлемо на запит.",
    anchor: "#contacts",
    anchorLabel: "Контакти",
  },
];

export const NAV = [
  { href: "#diagnostics", label: "Обладнання" },
  { href: "#own", label: "Власні розробки" },
  { href: "#service", label: "Сервіс" },
  { href: "#consumables", label: "Витратні" },
  { href: "#contacts", label: "Контакти" },
];

export const FUTURE_PAGES = ["Каталог", "Про компанію", "Виробники", "Статті", "Доставка та оплата", "Політика конфіденційності"];
