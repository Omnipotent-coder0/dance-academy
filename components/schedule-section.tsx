import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ScheduleSection() {
  const schedule = [
    {
      time: "9:00 AM",
      monday: "Ballet (Beg)",
      tuesday: "Hip-Hop (Int)",
      wednesday: "Ballet (Beg)",
      thursday: "Jazz (Beg)",
      friday: "Contemporary (Int)",
      saturday: "Open Studio",
    },
    {
      time: "10:30 AM",
      monday: "Jazz (Int)",
      tuesday: "Ballet (Int)",
      wednesday: "Salsa (Beg)",
      thursday: "Hip-Hop (Beg)",
      friday: "Tap (Beg)",
      saturday: "Ballet (Adv)",
    },
    {
      time: "12:00 PM",
      monday: "Lunch Break",
      tuesday: "Lunch Break",
      wednesday: "Lunch Break",
      thursday: "Lunch Break",
      friday: "Lunch Break",
      saturday: "Lunch Break",
    },
    {
      time: "1:30 PM",
      monday: "Contemporary (Beg)",
      tuesday: "Tap (Int)",
      wednesday: "Hip-Hop (Adv)",
      thursday: "Ballet (Adv)",
      friday: "Salsa (Int)",
      saturday: "Jazz (Adv)",
    },
    {
      time: "3:00 PM",
      monday: "Hip-Hop (Beg)",
      tuesday: "Jazz (Adv)",
      wednesday: "Ballet (Int)",
      thursday: "Contemporary (Adv)",
      friday: "Hip-Hop (Int)",
      saturday: "Performance Prep",
    },
    {
      time: "4:30 PM",
      monday: "Salsa (Beg)",
      tuesday: "Ballet (Beg)",
      wednesday: "Jazz (Int)",
      thursday: "Tap (Beg)",
      friday: "Ballet (Adv)",
      saturday: "Free Practice",
    },
    {
      time: "6:00 PM",
      monday: "Ballet (Adv)",
      tuesday: "Contemporary (Int)",
      wednesday: "Hip-Hop (Int)",
      thursday: "Salsa (Int)",
      friday: "Jazz (Adv)",
      saturday: "Closed",
    },
  ]

  const plans = [
    {
      name: "Monthly",
      price: "₹8,999",
      period: "per month",
      features: ["Unlimited classes", "Open studio access", "Performance opportunities", "Beginner workshops"],
      popular: false,
    },
    {
      name: "Quarterly",
      price: "₹23,999",
      period: "per quarter",
      features: [
        "Unlimited classes",
        "Open studio access",
        "Performance opportunities",
        "All workshops included",
        "Priority booking",
        "Guest passes (2)",
      ],
      popular: true,
    },
    {
      name: "Annual",
      price: "₹89,999",
      period: "per year",
      features: [
        "Unlimited classes",
        "Open studio access",
        "All performances included",
        "All workshops included",
        "Priority booking",
        "Guest passes (5)",
        "Private lesson discount",
        "Merchandise discount",
      ],
      popular: false,
    },
  ]

  return (
    <section id="schedule" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Schedule */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Weekly Schedule</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our classes run throughout the week with options for every skill level. Check our current schedule and
              find the perfect time for your dance journey.
            </p>
          </div>

          <div className="overflow-x-auto shadow-lg rounded-lg">
            <table className="min-w-full bg-card">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-4 text-left font-semibold min-w-[100px]">Time</th>
                  <th className="px-4 py-4 text-left font-semibold min-w-[140px]">Monday</th>
                  <th className="px-4 py-4 text-left font-semibold min-w-[140px]">Tuesday</th>
                  <th className="px-4 py-4 text-left font-semibold min-w-[140px]">Wednesday</th>
                  <th className="px-4 py-4 text-left font-semibold min-w-[140px]">Thursday</th>
                  <th className="px-4 py-4 text-left font-semibold min-w-[140px]">Friday</th>
                  <th className="px-4 py-4 text-left font-semibold min-w-[140px]">Saturday</th>
                  <th className="px-4 py-4 text-left font-semibold min-w-[140px]">Sunday</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-muted/20" : "bg-background"}>
                    <td className="px-4 py-4 font-medium text-primary border-r border-border">{row.time}</td>
                    <td className="px-4 py-4 border-r border-border">
                      <div className="text-sm font-medium">{row.monday}</div>
                    </td>
                    <td className="px-4 py-4 border-r border-border">
                      <div className="text-sm font-medium">{row.tuesday}</div>
                    </td>
                    <td className="px-4 py-4 border-r border-border">
                      <div className="text-sm font-medium">{row.wednesday}</div>
                    </td>
                    <td className="px-4 py-4 border-r border-border">
                      <div className="text-sm font-medium">{row.thursday}</div>
                    </td>
                    <td className="px-4 py-4 border-r border-border">
                      <div className="text-sm font-medium">{row.friday}</div>
                    </td>
                    <td className="px-4 py-4 border-r border-border">
                      <div className="text-sm font-medium">{row.saturday}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm font-medium text-muted-foreground">Closed</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden mt-8">
            <div className="text-center mb-6">
              <p className="text-muted-foreground">Swipe left to see more days →</p>
            </div>
            <div className="space-y-4">
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day) => (
                <Card key={day} className="overflow-hidden">
                  <CardHeader className="bg-primary text-primary-foreground py-3">
                    <CardTitle className="text-lg">{day}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      {schedule.map((row, index) => {
                        const dayClass = row[day.toLowerCase() as keyof typeof row] as string
                        if (dayClass === "Lunch Break") return null
                        return (
                          <div
                            key={index}
                            className="flex justify-between items-center py-2 border-b border-border last:border-0"
                          >
                            <span className="font-medium text-primary">{row.time}</span>
                            <span className="text-sm">{dayClass}</span>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Membership Plans */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Membership Plans</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Choose the membership plan that fits your schedule and goals. All plans include access to our supportive
              community and expert instruction.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? "border-primary shadow-lg scale-105" : ""}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-secondary text-secondary-foreground">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
