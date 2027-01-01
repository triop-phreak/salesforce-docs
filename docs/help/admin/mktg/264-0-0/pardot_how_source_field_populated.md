---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb728aa89a9c9b6154207d70f84ae362da688dcf1a8708fe9450972ffda540f2
title: How a Prospect’s Source Field Is Populated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_how_source_field_populated.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_how_source_field_populated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2ae93f452954f790f4a583d1958e910829d8e2239e9cf11b738759a5ebecda2
description: The value in a prospect’s source field is determined by the referring URL. The referring URL is the page the visitor was on before they visited a page with tracking code for the first time. Account Engagement pulls in source data when the referring URL is present and matches up with the expected website for a given vendor.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How a Prospect’s Source Field Is Populated

The value in a prospect’s source field is determined by the referring URL. The referring URL is the page the visitor was on before they visited a page with tracking code for the first time. Account Engagement pulls in source data when the referring URL is present and matches up with the expected website for a given vendor.

For example, if a prospect’s referring URL is www.linkedin.com/profile/SarahPersons and no UTM parameters exist, the prospect’s source field is LinkedIn.

Account Engagement looks at the type of source (natural search, ad, paid search, or empty), and the vendor for the prospect’s first touch with your marketing assets. The two parts (vendor + type) are then combined to give you a value for the source field. If the type of source is empty, the vendor populates the source field.

For example, the vendor Google can provide all three types: Google Paid Search (your Google Ads), Google Ad (content network ads), and Google Natural Search.

Here are some other vendors that can appear in the source field.

- Google
- Yahoo!
- MSN
- Bing
- Twitter
- LinkedIn
- Facebook
- PRweb
- Business.com
- Wikipedia
- Quora
- Marketwire
- MarketWatch
- TechCrunch
- StumbleUpon
- Baidu
- Craigslist
- Ask.com
- Reddit
- Indeed.com
- Feedburner
- Monster
- Scribd
- Eventbrite
- Google Plus