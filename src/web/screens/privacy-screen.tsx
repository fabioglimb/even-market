import { Card, Page, ScreenHeader } from "even-toolkit/web"

// Privacy policy shown inside the app. Keep in sync with PRIVACY.md.
const SECTIONS: { title: string; body: string[] }[] = [
  {
    "title": "Who is responsible",
    "body": [
      "ER Market is an independent app made by F3TCH (Fabio Galimberti). It is not made by Even Realities. For any privacy question or request, write to f3tch.glimb@gmail.com."
    ]
  },
  {
    "title": "The short version",
    "body": [
      "ER Market has no account, no ads, no analytics and no tracking. We do not sell your data or share it with anyone for marketing."
    ]
  },
  {
    "title": "Stored on your phone",
    "body": [
      "Your watchlist, holdings, price alerts and settings are stored on your phone, in the Even Realities app storage."
    ]
  },
  {
    "title": "Market data",
    "body": [
      "Stock, forex and commodity prices and news are requested through our server, which forwards only the symbol or search to Yahoo Finance, so Yahoo does not see your IP address. Crypto prices are requested directly from your phone to CoinGecko, which sees your IP address and the coins requested. Articles you open in News are loaded through our server, which does not store them."
    ]
  },
  {
    "title": "Dashboard card and alerts (optional)",
    "body": [
      "To build the Dashboard card and alert notifications, the Even Realities app sends your watchlist symbols, position sizes, active alert rules and time zone to our server. No name, email or account is sent. Watchlist and positions are used for the card and never stored. Only your alert rules and time zone are kept, under an anonymous hashed id, for up to 14 days after the last change, plus alerts waiting to be shown for up to 6 hours."
    ]
  },
  {
    "title": "Our server",
    "body": [
      "Some features go through our server, g2hub.f3tch.net, which runs on Cloudflare. Cloudflare processes the technical data of each request, such as your IP address, to deliver it and protect it from abuse. Cloudflare is certified under the EU-US Data Privacy Framework. We do not keep request logs."
    ]
  },
  {
    "title": "Not investment advice",
    "body": [
      "Prices can be delayed by up to 15 minutes and may be incomplete or wrong. Nothing in ER Market is financial or investment advice."
    ]
  },
  {
    "title": "Even Realities",
    "body": [
      "The Even Realities app, Even Hub and the glasses are run by Even Realities, and their own privacy policy applies to them."
    ]
  },
  {
    "title": "Legal basis",
    "body": [
      "We process data only to provide the features you choose to use (Art. 6(1)(b) GDPR) and to keep the service secure (Art. 6(1)(f) GDPR)."
    ]
  },
  {
    "title": "Your rights",
    "body": [
      "You can ask to access, correct or delete your data, or object to its processing, by writing to f3tch.glimb@gmail.com. You can delete everything stored on your phone by uninstalling the app. You can also complain to your data protection authority; in Italy this is the Garante per la protezione dei dati personali."
    ]
  },
  {
    "title": "Changes",
    "body": [
      "If this policy changes, the new version will be shown here. Last updated: 18 December 2026."
    ]
  }
]

export function PrivacyScreen() {
  return (
    <Page className="max-w-[640px]">
      <ScreenHeader title="Privacy" subtitle="How ER Market handles your data" />
      <div className="space-y-3">
      {SECTIONS.map((section) => (
        <Card key={section.title}>
          <h2 className="text-[15px] tracking-[-0.15px] text-text font-normal mb-1">{section.title}</h2>
          {section.body.map((p) => (
            <p key={p} className="text-[13px] tracking-[-0.13px] text-text-dim font-normal">{p}</p>
          ))}
        </Card>
      ))}
    </div>
    </Page>
  )
}
