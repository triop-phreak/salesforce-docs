---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e6512c795e984f5e6cce6cf3abf2ed025a4eb6d759fb1710748679ec89847e6
title: Use the Journey Analytics Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_use_analytics_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_analytics_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 350dee33a8e762d98e4990aa52009bee4b203b03947350f5232d092581258c96
description: To see robust data on Journey Builder emails, push messages, and SMS messages, access the Journey Analytics dashboard in your Google Analytics-enabled Marketing Cloud Engagement account. When the Analytics integration is enabled, any user in your account can access the dashboard in a journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Use the Journey Analytics Dashboard

To see robust data on Journey Builder emails, push messages, and SMS messages, access the Journey Analytics dashboard in your Google Analytics-enabled Marketing Cloud Engagement account. When the Analytics integration is enabled, any user in your account can access the dashboard in a journey.

To use Analytics in a journey, link your Salesforce and Analytics accounts, and follow Google’s login process. Then enable Analytics Tracking in Journey Settings, and add the domains whose UTM parameters you want to track. If you don’t add a domain, Analytics tracks all domains that the journey’s links point to.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note The Goals component in Journey Analytics isn’t linked or related to Journey Builder goals or exit criteria.

1. To open the Journey Analytics dashboard, open a journey, and click ![the Journey Analytics icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_journey_analytics_icon_1.png).
2. Select the view to use.
3. To select a range of up to 30 days, click the date range. The date range must begin on or after the first day that the journey is active.
    
    You can also select another date range to compare to, but the date ranges can’t overlap. The date range must begin on or after the first day that the journey is active. The maximum date range between the first date and last date is 30 days. You can query the data for 2 years.
    
    When you select a date range and compare it with a different date range, the rate of change appears in each dashboard tile.
4. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_gai_settings_icon.png).
5. To add or remove a view, click **View**.
6. To select up to five goals, click **Goals**.
7. To select accounts and properties, click **GA4 Property**.
8. Click **Done**.
9. To select data streams, click **Data Streams**.
10. Click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Changes made to components and their display order persist after you leave the journey.
11. To select email or mobile message metrics, click **Filters**.
12. Choose whether to show channel performance in aggregate or segregated by channel.

To change the components’ display order, drag each component to the desired position.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)

Tip When SMS activities generate Google Analytics metrics, reporting doesn’t appear in the Content section. SMS messages don’t include content assets or blocks.

#### See Also

- [Google Analytics Solutions](https://www.google.com/analytics/services-support/)
- [Google Analytics Help Center](https://support.google.com/analytics/#topic=1727148)
- [Create and manage goals](https://support.google.com/analytics/answer/1012040?hl=en)
- [Conversions reports](https://support.google.com/analytics/answer/1037249?hl=en)