---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d8a42dd04fc735731633741cbae1f3433367e2e525c19044149f33860f1da07
title: Show Custom Lightning Web Components in the Agentforce Chat Window on Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lsc_customer_engagement_custom_lwc_agentforce_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_custom_lwc_agentforce_mobile.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0228a7b71ba0c2c490cc88ea99affdfb01a7d480dfc9474375d5f04ae1969347
description: Show custom Lightning Web Components as agent action responses in the Agentforce chat window on the Life Sciences Cloud mobile app. Previously supported only on the desktop site, you can now deliver these same custom visual experiences to your field users by configuring a custom Lightning type bundle with a mobile renderer.
products:
  - Cross Cloud
release: "262"
---
# Show Custom Lightning Web Components in the Agentforce Chat Window on Mobile

Show custom Lightning Web Components as agent action responses in the Agentforce chat window on the Life Sciences Cloud mobile app. Previously supported only on the desktop site, you can now deliver these same custom visual experiences to your field users by configuring a custom Lightning type bundle with a mobile renderer.

**Where:** This feature is available in:

- Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license or the Agentforce for Life Sciences Cloud add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.
- Life Sciences Cloud mobile app for iOS (iPad only).

**When:** This feature is available starting the week of July 20, 2026.

**Who:** This feature is available to all users. End users need the permissions assigned by the Agentforce agent configuration.

**How:** Configure your custom Lightning type bundle to include a `renderer.json` file in the `lightningMobileGenAi` directory. On the mobile app, LWC components receive parameters through the `CurrentPageReference` wire adapter with a `c__` prefix instead of through the `@api value` attribute used on the desktop site.

#### See Also

- [_Salesforce Help_: Custom Lightning Web Components in the Agentforce Chat Window](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_agentforce_chat.htm&language=en_US)