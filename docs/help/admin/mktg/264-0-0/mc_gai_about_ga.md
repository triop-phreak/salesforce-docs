---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e77a017e3de1ddb60a9ab5356bb41ee967dfa2d5587d079c57ba21824df35c2
title: Google Analytics Integration for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gai_about_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gai_about_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f476d0eb0f0d60405925a9dcc0cd824fc165dc1fe30f84da86e7dd10f1fb98e5
description: The Google Analytics integration for Marketing Cloud Engagement uses Google Analytics 4 (GA4), which offers free and paid versions. You can use either version with Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Analytics Integration for Marketing Cloud Engagement

The Google Analytics integration for Marketing Cloud Engagement uses Google Analytics 4 (GA4), which offers free and paid versions. You can use either version with Marketing Cloud Engagement.

The free version of GA4 gives you access to sampled data reporting about your customer interactions. The Engagement integration adheres to Google’s analytics sampling rate. For more information, see [Google Analytics Collection Limits and Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas) in the Google Analytics documentation.

Google’s paid version of GA4, called Google Analytics 360, provides access to unsampled data and audiences so that your marketing team has up-to-the-moment insight into customer behaviors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note

Google discontinued the previous version of Google Analytics, called Universal Analytics (UA). If you previously used UA properties, you must re-create them in GA4 if you want to use them with Marketing Cloud Engagement. See _Google Analytics Help_: [Make the switch to Google Analytics 4](https://support.google.com/analytics/answer/10759417).

After you re-create the properties, modify your journeys to remove UA entry sources and replace them with data extension entry sources that reference your GA4 properties.