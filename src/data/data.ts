
import kotlet from "../assets/image/kootlet.png"
import ash from "../assets/image/Ash Reshteh (Persian Herb, Bean, and Noodle Soup).jpeg"
import tea from "../assets/image/drinck.jpeg"
import berger from "../assets/image/berger.jpeg"
import hotdog from "../assets/image/hotdog.jpeg"


export type TMenuData = {
  name: string
  image: string
  price: number
  detail: string
}

export const MenuData: TMenuData[] = [
  {
    name: "کتلت گوشت",
    image: kotlet,
    price: 340,
    detail: "گوشت چرخ‌کرده، سیب‌زمینی، پیاز، تخم‌مرغ و ادویه مخصوص، همراه با خیارشور و گوجه و پیازجعفری"
  },
  {
    name: "برگر ذغالی",
    image: berger,
    price: 460,
    detail:"گوشت راسته دستی چرخ شده، گوجه، کاهو، پنیر ورقه ای، سس مخصوص لوک تراک"
  },
  {
    name: "هات داگ ذغالی",
    image: hotdog,
    price: 360,
    detail: "هات داگ %70، پنیر ورقه ای، سس مخصوص لوک تراک"
  },
  {
    name: "آش کرمانشاهی",
    image: ash,
    price: 230,
    detail: "نخود، لوبیا، عدس، سبزی آش، رشته و پیازداغ و نعناع‌داغ"
  },
  {
    name: "چای و دمنوش",
    image: tea,
    price: 90,
    detail: "چای تازه‌دم و دمنوش‌های گیاهی با عطر و طعم طبیعی"
  },
]
