---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43fec8fd07867f2d5d40b6effe0e424ea18addfc2da46662c61a96a4adf4467f
title: Journey Analytics Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_google_analytics_engagement_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_google_analytics_engagement_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9f3eef406a7fbac6f8c776595de35ac9d7251757f180a19949a3b6b402cf626
description: Access unified cross-channel performance data in Journey Builder, and easily track your marketing campaign’s effectiveness. Journey Analytics, powered by Google Analytics, unites Marketing Cloud Engagement SMS, push messaging, and email capabilities with Analytics behavioral data in a single dashboard. You can compare how goals configured in Google Analytics perform over time, and you can see ecommerce, messaging performance, and site usage data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Journey Analytics Dashboard

Access unified cross-channel performance data in Journey Builder, and easily track your marketing campaign’s effectiveness. Journey Analytics, powered by Google Analytics, unites Marketing Cloud Engagement SMS, push messaging, and email capabilities with Analytics behavioral data in a single dashboard. You can compare how goals configured in Google Analytics perform over time, and you can see ecommerce, messaging performance, and site usage data.

Track your marketing campaign’s effectiveness across views in your account for the date range you select. View and compare how goals configured in Google Analytics perform, and compare data over different periods.

To use Google Analytics in a journey, link your Salesforce and Google Analytics accounts, and follow Google’s login process.

## Considerations

- Any user in your account can access the Journey Analytics dashboard in a journey.
- When Google Analytics is enabled for your account, tracking is available by default in all journeys.
- When you create another version of a journey, it includes tracking even if Google Analytics was disabled when the journey was created.
- The Journey Analytics data shown on the dashboard pertains to all versions of the journey and isn’t separated by journey version.
- The delivery rate is calculated by subtracting bounces from the number of total sends, and then dividing the total sends by that number. When there are no bounces, the delivery rate is 100%.

The Goals component in Journey Analytics isn’t linked or related to Journey Builder goals or exit criteria. For more information on goals, see Google Analytics help.