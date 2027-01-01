---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 020892495e1018b98e20b66d13d2dc435d5d2aed70a375f653664adf15b3fbdd
title: Salesforce Data 360 Integration with Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_cdp_integration_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_cdp_integration_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051e1137a5ea6a1b589d6c592ba83dbe3bfd1c4d98bfa6dbef4d22c0802abbe2
description: Show your customers personalized media content. Advertising Sales Management works with Salesforce Data 360 for Marketing to help you segment your customers more granularly.
products:
  - Media
release: "264"
---
# Salesforce Data 360 Integration with Advertising Sales Management

Show your customers personalized media content. Advertising Sales Management works with Salesforce Data 360 for Marketing to help you segment your customers more granularly.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Salesforce Data 360 for Marketing collects, unifies, and enriches all your company's customer data in one place, even from data sources that don't traditionally share data with each other. Use this enriched data to build customer segments and make these segments available to Advertising Sales Management. In Advertising Sales Management, you can then use customer segments from Salesforce Data 360 as your target audience for your media campaign, enabling you to provide more targeted advertising to your customers.

Salesforce recommends that you integrate Advertising Sales Management with Google Ad Manager.

Using the integration successfully requires coordination among several user personas. To make sure that audience segment data is shared among Salesforce Data 360, Advertising Sales Management, and Google Ad Manager, identify staff members who can assume these user personas:

- **Data Analyst**. The Data Analyst works primarily with Salesforce Data 360 for Marketing to integrate data from several sources, define segments, and let the Advertising Sales Management agent know when segment data is ready to be imported into Advertising Sales Management.
- **Media Planner**. The Media Planner primarily works on the Advertising Sales Management Agent console. The Media Planner queries segment data from Salesforce Data 360 for Marketing, and then imports the relevant segment data into Advertising Sales Management.
- **Ad Manager**. The Ad Manager manages and monitors the media campaign in Google Ad Manager, and coordinates with the Media Planner to understand updates made to audience segments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects per your chosen policy according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

## See Also

- [Say Hello to Data 360](https://www.salesforce.com/eu/data/)
- [Integrate Google Ad Manager with Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_integrate_gam.htm&language=en_US)
- [About Targeting Categories and Segments](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_targeting_categories_and_segments.htm&language=en_US)

To set up and use the Data 360 integration with Advertising Sales Management, follow these instructions:

- **[Integrate Salesforce Data 360 with Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_cdp_integrate.htm&release=264.0.0&type=5)**  
    Set up audience segments, create Lightning pages, and import audience segments to use Data 360 with Advertising Sales Management in Media Cloud.
- **[Upload Salesforce Data 360 Segments to Google Ad Manager](https://help.salesforce.com/s/articleView?id=ind.media_asm_upload_salesforce_data_cloud_segments_to_google_ad_manager.htm&release=264.0.0&type=5)**  
    After you've imported Salesforce Data 360 segments to Advertising Sales Management, manually upload relevant Salesforce Data 360 segments to Google Ad Manager.