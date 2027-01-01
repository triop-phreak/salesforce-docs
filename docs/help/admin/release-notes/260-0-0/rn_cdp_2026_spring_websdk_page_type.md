---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31832d84eeb4a7efc074a6f742b6947d365d6c9312046dd836f47629bf71ba63
title: Capture Real-Time Engagement Data with Page Type for Google Analytics 4
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_websdk_page_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_websdk_page_type.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd658e78a93b6a47f1b92e7b44a52ae7a15fe2da3da4daa200d392fefd65c767
description: Leverage the Salesforce Web SDK to gather real-time user browsing, activity, and engagement data using the Page Type feature. By integrating with Google Analytics 4 (GA4), you can capture page types and contextual attributes to power personalized digital experiences.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Capture Real-Time Engagement Data with Page Type for Google Analytics 4

Leverage the Salesforce Web SDK to gather real-time user browsing, activity, and engagement data using the Page Type feature. By integrating with Google Analytics 4 (GA4), you can capture page types and contextual attributes to power personalized digital experiences.

**Where:** This change applies to Data 360 SDK.

**When:** This change is available in February 2026.

**How:** In Google Tag Manager (GTM), create a Custom HTML tag to push your page configuration object to the \`sfWebInteractionsDataLayer\`. The Salesforce Web SDK reads this object to identify \`pageType\` and \`contextualAttributes\`.

#### See Also

- [_Salesforce Developers_: Google Analytics 4 Page Types in Data 360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-connector-ga4-page-types.html)