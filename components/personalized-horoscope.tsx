import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookmarkIcon, ShareIcon } from "lucide-react"

interface PersonalizedHoroscopeProps {
  sign: string
  period: "daily" | "weekly" | "monthly"
}

const generateHoroscopeContent = (sign: string, period: string) => {
  const horoscopes = {
    daily: {
      Aries:
        "Your fiery energy is at its peak today, Aries. The stars align to bring you opportunities for leadership and new beginnings. Trust your instincts and take bold action - the universe supports your ambitious nature.",
      Taurus:
        "Steady Taurus, today calls for patience and practical thinking. Venus blesses your relationships and financial matters. Focus on building solid foundations rather than rushing into new ventures.",
      Gemini:
        "Your quick wit and communication skills shine brightly today, Gemini. Mercury enhances your ability to connect with others and share ideas. Embrace variety and stay curious about the world around you.",
      Cancer:
        "Emotional depth guides you today, dear Cancer. The moon's influence brings intuitive insights and strengthens family bonds. Trust your feelings and nurture the relationships that matter most.",
      Leo: "Your natural charisma commands attention today, Leo. The sun illuminates your path to success and recognition. Step into the spotlight with confidence and let your creativity flow freely.",
      Virgo:
        "Attention to detail serves you well today, Virgo. Your analytical mind helps solve complex problems and improve existing systems. Focus on organization and practical solutions.",
      Libra:
        "Balance and harmony are your superpowers today, Libra. Venus brings beauty and partnership opportunities. Seek fairness in all dealings and trust your aesthetic sensibilities.",
      Scorpio:
        "Your intensity and passion drive transformation today, Scorpio. Pluto's influence reveals hidden truths and deep insights. Embrace change and trust your powerful intuition.",
      Sagittarius:
        "Adventure calls to your free spirit today, Sagittarius. Jupiter expands your horizons and brings opportunities for growth. Embrace new experiences and share your wisdom with others.",
      Capricorn:
        "Your determination and discipline lead to success today, Capricorn. Saturn rewards your hard work and commitment to long-term goals. Stay focused on your ambitions.",
      Aquarius:
        "Innovation and originality set you apart today, Aquarius. Uranus sparks creative solutions and humanitarian impulses. Think outside the box and embrace your uniqueness.",
      Pisces:
        "Your compassion and intuition guide you today, Pisces. Neptune enhances your spiritual connection and artistic abilities. Trust your dreams and help others with your gentle wisdom.",
    },
    weekly: {
      Aries:
        "This week brings dynamic energy and new opportunities, Aries. Your leadership qualities are highlighted, especially mid-week. A chance encounter could lead to an exciting collaboration. Stay open to unexpected possibilities.",
      Taurus:
        "Stability and growth characterize your week, Taurus. Financial matters improve, and relationships deepen. Take time for self-care and enjoy life's simple pleasures. Your patience will be rewarded.",
      Gemini:
        "Communication and learning take center stage this week, Gemini. New information comes your way that could change your perspective. Network actively and share your ideas with confidence.",
      Cancer:
        "Family and emotional connections are emphasized this week, Cancer. Your nurturing nature brings comfort to others. Trust your intuition in making important decisions about your personal life.",
      Leo: "Your creativity and self-expression shine brightly this week, Leo. Recognition for your talents is likely. Take center stage and don't be afraid to show your true colors to the world.",
      Virgo:
        "Organization and improvement projects dominate your week, Virgo. Your attention to detail helps solve long-standing problems. Health and wellness routines bring positive results.",
      Libra:
        "Relationships and partnerships are highlighted this week, Libra. Seek balance in all your interactions. Your diplomatic skills help resolve conflicts and create harmony around you.",
      Scorpio:
        "Transformation and deep insights characterize your week, Scorpio. Hidden truths come to light, leading to powerful realizations. Embrace change and trust your regenerative abilities.",
      Sagittarius:
        "Expansion and adventure fill your week, Sagittarius. New learning opportunities arise, possibly involving travel or higher education. Your optimism inspires others to dream bigger.",
      Capricorn:
        "Career advancement and goal achievement are featured this week, Capricorn. Your hard work pays off in tangible ways. Stay disciplined and focused on your long-term objectives.",
      Aquarius:
        "Innovation and social connections drive your week, Aquarius. Your unique perspective attracts like-minded individuals. Embrace technology and progressive ideas that benefit humanity.",
      Pisces:
        "Spiritual growth and artistic inspiration flow through your week, Pisces. Your empathy helps heal others' emotional wounds. Pay attention to dreams and synchronicities.",
    },
    monthly: {
      Aries:
        "This month marks a powerful new beginning in your life, Aries. Your natural leadership abilities are called upon in both personal and professional spheres. The first half of the month brings exciting opportunities that require quick decision-making. Trust your instincts and take bold action. The second half focuses on building upon the foundations you've established. Your pioneering spirit attracts supporters who believe in your vision.",
      Taurus:
        "Stability and growth are the themes of your month, Taurus. Financial opportunities present themselves, requiring your practical wisdom to evaluate properly. Your relationships deepen as you show your reliable and nurturing nature. Mid-month brings a chance to invest in something meaningful for your future. Your patience and persistence pay off in ways you hadn't expected. Focus on building lasting value rather than quick gains.",
      Gemini:
        "Communication and learning dominate your month, Gemini. Your curiosity leads you down fascinating paths of discovery. New connections made early in the month prove valuable for future collaborations. Your adaptability helps you navigate changing circumstances with ease. Writing, teaching, or sharing knowledge becomes particularly rewarding. The month ends with a breakthrough in understanding that changes your perspective on an important matter.",
      Cancer:
        "Emotional depth and family connections characterize your month, Cancer. Your intuitive abilities are heightened, helping you understand others' needs before they're expressed. Home and family matters require attention but bring deep satisfaction. Your nurturing nature attracts those seeking comfort and guidance. Mid-month brings an opportunity to heal old emotional wounds. Trust your feelings as they guide you toward greater emotional security.",
      Leo: "Your creative powers reach new heights this month, Leo. Recognition for your talents comes from unexpected sources. Your natural charisma opens doors to new opportunities in entertainment, leadership, or creative fields. The spotlight finds you whether you seek it or not. Your generous spirit inspires others to be their best selves. A romantic opportunity or creative collaboration brings joy and fulfillment to your life.",
      Virgo:
        "Organization and improvement projects take center stage this month, Virgo. Your analytical skills help solve complex problems that have been lingering. Health and wellness routines you implement now have lasting positive effects. Your attention to detail is noticed and appreciated by those in authority. Service to others brings unexpected rewards. The month ends with a sense of accomplishment and improved efficiency in all areas of life.",
      Libra:
        "Relationships and partnerships are the focus of your month, Libra. Your diplomatic skills are in high demand as others seek your counsel in resolving conflicts. A significant partnership, either business or personal, reaches a new level of commitment. Your sense of beauty and harmony influences your environment positively. Legal matters, if any, resolve in your favor. Balance becomes not just a goal but a lived reality.",
      Scorpio:
        "Transformation and regeneration mark this powerful month for you, Scorpio. Deep psychological insights lead to profound personal changes. Your investigative abilities uncover hidden truths that change everything. A situation that seemed impossible to resolve suddenly finds a solution through your persistence. Your magnetic personality attracts influential allies. The month brings a rebirth of sorts, leaving you stronger and more authentic.",
      Sagittarius:
        "Expansion and adventure characterize your month, Sagittarius. Opportunities for travel, higher learning, or publishing present themselves. Your philosophical insights inspire others to broaden their horizons. Foreign connections or international matters play a significant role in your success. Your optimism and enthusiasm are contagious, attracting opportunities from distant places. The month ends with a expanded worldview and new possibilities on the horizon.",
      Capricorn:
        "Achievement and recognition define your month, Capricorn. Your disciplined approach to long-term goals finally pays off in visible ways. Authority figures take notice of your reliability and competence. A promotion, award, or public acknowledgment is likely. Your practical wisdom helps others navigate challenging situations. The month brings a sense of having climbed another mountain successfully, with even greater peaks visible ahead.",
      Aquarius:
        "Innovation and humanitarian efforts drive your month, Aquarius. Your unique perspective on social issues attracts attention from progressive organizations. Technology plays a significant role in advancing your goals. Your friendship network expands to include influential and like-minded individuals. A group project or community initiative benefits greatly from your involvement. The month ends with a sense of contributing meaningfully to positive change in the world.",
      Pisces:
        "Spiritual growth and artistic inspiration flow through your month, Pisces. Your empathetic nature helps heal divisions in your community. Dreams and intuitive insights provide guidance for important decisions. Your creative abilities find new outlets for expression. Water-related activities or locations play a significant role in your well-being. The month brings a deeper connection to your spiritual path and a clearer understanding of your life's purpose.",
    },
  }

  return (
    horoscopes[period][sign as keyof (typeof horoscopes)[typeof period]] ||
    "The stars have special guidance for you today. Trust your intuition and embrace the cosmic energy surrounding you."
  )
}

export function PersonalizedHoroscope({ sign, period }: PersonalizedHoroscopeProps) {
  const content = generateHoroscopeContent(sign, period)
  const currentDate = new Date()

  const getDateRange = () => {
    switch (period) {
      case "daily":
        return currentDate.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      case "weekly":
        const weekStart = new Date(currentDate)
        weekStart.setDate(currentDate.getDate() - currentDate.getDay())
        const weekEnd = new Date(weekStart)
        weekEnd.setDate(weekStart.getDate() + 6)
        return `${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${weekEnd.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
      case "monthly":
        return currentDate.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
        })
      default:
        return ""
    }
  }

  return (
    <Card className="border-border/50 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="font-serif text-xl text-primary">
              {sign} {period.charAt(0).toUpperCase() + period.slice(1)} Horoscope
            </CardTitle>
            <CardDescription className="text-base">{getDateRange()}</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <BookmarkIcon className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <ShareIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed text-base mb-4">{content}</p>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
            Personalized for {sign}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {period.charAt(0).toUpperCase() + period.slice(1)} Forecast
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
