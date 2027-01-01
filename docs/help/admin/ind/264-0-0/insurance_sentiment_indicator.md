---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9066a63967501a6bdef575e478fbf5e24ed6eb925c68d4fdff7273fe63e6112a
title: Sentiment Indicator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_sentiment_indicator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_sentiment_indicator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88eefe493d3146be21f579da318d5d1c130f0806fcf2a0db3aba7e8e851a03ac
description: Know the current sentiment of the customer based on past engagements with the contact center and the sentiment recorded for those engagements.
products:
  - Insurance
release: "264"
---
# Sentiment Indicator

Know the current sentiment of the customer based on past engagements with the contact center and the sentiment recorded for those engagements.

The sentiment indicator graph displays the sentiment of the customer on a scale of 1 to 5, where a score of 5 indicates the customer is happy with the interactions. A score of 1 indicates that the customer service interaction was disappointing while a score of 3 is a neutral rating.

The customer service representative can click **View Analysis** to open a Sentiment Analysis card and get details on past engagements. The analysis card shows details of each engagement interaction, such as the reason, the attendee name, the channel, the start date time, and the sentiment. There's also an icon adjacent to the engagement interaction that indicates the channel of communication. The default icon is a voice call.

Sentiment Indicator is a preconfigured FlexCard component on the Insurance Agent Console. If the Sentiment Indicator card is missing from your Insurance Agent Console, go to the Lightning App Builder and add the `OrganicINSISESentimentIndicatorCard` to the page layout.