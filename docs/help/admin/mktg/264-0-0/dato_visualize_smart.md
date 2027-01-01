---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ddd59d305462803a232a312cc721057ea713703a052c12816a2151e0df543ca
title: SmartLenses in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_smart.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_smart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5106588e592b45f602a7ef3e4b2337bf0f4ef09d85a752d3c2266a6d936dc71f
description: SmartLenses are predefined dashboard pages that are created for you after a supported data source is created for the first time. After the data source is processed and data is retrieved, a notification appears with a link to the SmartLenses dashboard page. All SmartLenses dashboard pages are hosted under one designated SmartLenses collection.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# SmartLenses in Marketing Cloud Intelligence

SmartLenses are predefined dashboard pages that are created for you after a supported data source is created for the first time. After the data source is processed and data is retrieved, a notification appears with a link to the SmartLenses dashboard page. All SmartLenses dashboard pages are hosted under one designated SmartLenses collection.

SmartLenses are available for these data sources:

- Adform
- Adroll
- Adwords
- Airpush
- AOL 1-Video
- Appnexus
- Atlas
- Bing
- Brandwatch DV360
- DV360 TrueView
- Facebook Ads
- Facebook Insights
- Google Analytics
- Google Search Ads 360
- Google Campaign Manager
- Google Search Console
- Hubspot
- Kochava
- LINE
- LinkedIn Ads
- LinkedIn Company
- Mailchimp
- Marketing Cloud Account Engagement (Pardot)
- MediaMath
- Moat-Display
- Outbrain
- Plista
- Salesforce Email Studio (ExactTarget)
- Sizmek
- Taboola
- TikTok
- Twitter Ads
- Twitter Social
- Yahoo Gemini
- YouTube Ads (by Adwords)
- YouTube Insights

## SmartLenses View

SmartLenses visualizations are built to match industry standards, tailored for the data source in question. The SmartLenses view changes according to the data source and, in some cases, according to the extended properties set up in the data source. For example, a Facebook data stream with no extended properties creates a different dashboard page view than a Facebook data stream with the **get country** checkbox selected.

Some data sources generate multiple SmartLenses dashboard page to provide a more convenient view. For example, the Google Ads data source creates a general view dashboard page and a keyword level dashboard page with a more in-depth view.

## SmartLenses Settings

The SmartLenses collection has sharing permissions set to admins only, and all dashboard pages are set to unpublished. You can change these permissions to make the SmartLenses available to other users or copy these dashboard pages to a collection accessible to them.

The SmartLenses dashboard pages are filtered on the relevant data source and show data from all data streams created for that data source. The dashboard page date range is the previous month, but you can change the page’s settings.

## Deleting SmartLenses Pages and Collections

If you delete a SmartLenses dashboard page, the dashboard page isn’t created in the workspace again. If you delete the SmartLenses collection, a collection is created the next time a SmartLenses dashboard page is created.

Watch this video about utilizing smart lenses:

Watch this video about installing smart lenses: