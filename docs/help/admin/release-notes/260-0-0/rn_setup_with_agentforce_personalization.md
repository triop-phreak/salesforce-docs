---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d9bb2a434588b6478f28cebc09015b5f7501c54501aa625417ee6a3caca4d04
title: Get Enhanced Conversation Recommendations in Setup with Agentforce (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_setup_with_agentforce_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_personalization.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44c442b8f3b99063a5086ddbfa3b833b0e7c8277dd1ce44b32db7f5cebb01ffb
description: Use engagement insights to improve search recommendations and agentic conversations for selected users in Setup with Agentforce (Beta). When enabled, this feature uses Data 360 to collect and process page views, record changes, and other user run-time data for a more personalized Setup with Agentforce experience.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Get Enhanced Conversation Recommendations in Setup with Agentforce (Beta)

Use engagement insights to improve search recommendations and agentic conversations for selected users in Setup with Agentforce (Beta). When enabled, this feature uses Data 360 to collect and process page views, record changes, and other user run-time data for a more personalized Setup with Agentforce experience.

**Where:** This feature is available in Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Setup with Agentforce is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement, if executed by Customer, and the Non-GA Credit Consumption term in the [Product Terms Directory](https://ptd.salesforce.com/). Enabling this pilot or beta service consumes Data 360 credits and is at the Customer's sole discretion.

**When:** This feature is available starting in the week of February 23, 2026.

**How:** To turn on Enhanced Conversation Recommendations, first turn on Setup with Agentforce and its required permissions. For more information, see [Salesforce Help: Configure Setup with Agentforce (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_configuration.htm&type=5&language=en_US).

Then, from Setup, in the Quick Find box, enter and then select Setup with Agentforce (Beta). In the (Optional) Enhanced Conversation Recommendations section, turn on the toggle.

![A screenshot of the Setup with Agentforce (Beta) configuration page with a highlight on the Enhanced Conversation Recommendations setting.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/customization/setup_agentforce_personalization_setting.png)

Finally, make sure that you identify the Salesforce admins and users that you want to collect and process engagement data from. Assign the Collect User Engagement Data for Insight Calculation user permission to users for them to get enhanced Agentforce recommendations in Setup with Agentforce.

#### See Also

- [_Salesforce Help_: Setup with Agentforce (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US)
- [_Salesforce Winter '26 Release Notes_: Streamline Administrative Tasks with Setup with Agentforce (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_beta.htm&release=260&language=en_US)