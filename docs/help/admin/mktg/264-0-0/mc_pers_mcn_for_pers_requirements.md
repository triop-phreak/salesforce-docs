---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4e69ee1ae4c7ba652443f88d711c3011165a293299305e399d0d0bbd42dabb7
title: Marketing Cloud Next for Personalization Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c906545c7f8f0243b98aebd22497ec11659f83c97ca9915e6dacb957adf612a
description: Marketing Cloud Next for Personalization is intended only for customers currently using Marketing Cloud Personalization, and requires the use of a specific edition and certain Salesforce products.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Marketing Cloud Next for Personalization Requirements

Marketing Cloud Next for Personalization is intended only for customers currently using Marketing Cloud Personalization, and requires the use of a specific edition and certain Salesforce products.

Before you begin, in addition to having a working version of Marketing Cloud Personalization, make sure to enable the Marketing Cloud Personalization SDK and the Data 360 SDK to coexist on the same website.

- The Salesforce MC Personalization+ edition enables the use of both the Marketing Cloud Personalization and Salesforce Personalization products on the same org. They can’t coexist without it! Contact your Salesforce Customer Representative for details.
- If you don’t have access to MC Personalization+ Edition, but have access to Salesforce Personalization, you can enable coexistence in the Salesforce Personalization Setup from the Marketing Cloud Next: Enable SDK Website Coexistence page.

The Marketing Cloud Personalization SDK and Data 360 SDK leveraged the same namespace of Salesforce Interactions. To make it safe to use the two products together, the coexistence capability changes the namespace on the Data 360 side. No modifications are required within the Data 360 sitemap.

Before performing any procedures to enable Marketing Cloud Next for Personalization, also make sure that:

- Data 360 is configured and operational.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Data 360 isn't required to quote the MC Personalization+ edition, but it's required to use Salesforce Personalization capabilities.
- Salesforce Personalization is set up using its foundational data and is enabled.

For more information about how to get started on your Marketing Cloud Next for Personalization journey, contact your Salesforce Customer Representative.

#### See Also

- [Benefits of Marketing Cloud Next for Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_benefits.htm&release=264.0.0&type=5 "Marketing Cloud Next for Personalization enables you to extend your Marketing Cloud Personalization data to Data 360 without affecting your existing Marketing Cloud Personalization setup and infrastructure.")
- [Enable Marketing Cloud Personalization and Salesforce Personalization Coexistence](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_enable_coexist.htm&release=264.0.0&type=5 "Marketing Cloud Personalization and Salesforce Personalization both use different Web SDKs. For these apps to operate together, you must enable them to coexist on the same website.")
- [Get Started with Marketing Cloud Next for Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_pers_learning_map.htm&release=264.0.0&type=5 "Use your Marketing Cloud Personalization data in Data 360 to create and deploy personalized content using Salesforce Personalization.")