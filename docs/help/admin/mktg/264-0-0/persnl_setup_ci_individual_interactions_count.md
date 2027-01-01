---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 140df18ede4a79423f7e0e3742308988c630682ed65e4ef4d9f710d64874b588
title: Configure a Real-Time Insight for Individual Interactions (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_ci_individual_interactions_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_ci_individual_interactions_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63d30d72355aaeb6ad6b948e96b6dce77a8de38427b1a3833d90aba3860b385b
description: The Individual Interactions Count real-time insight provides the number of events associated with a unified profile. You use the Visual Builder to create a real-time insight.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure a Real-Time Insight for Individual Interactions (Example)

The Individual Interactions Count real-time insight provides the number of events associated with a unified profile. You use the Visual Builder to create a real-time insight.

1. In Data 360, use the Visual Builder to [create a real-time insight](https://help.salesforce.com/s/articleView?id=data.c360_a_create_real_time_insight.htm&language=en_US) and select **Count** for the measure.
2. Search for the Shopping Cart Engagement object, and select the **Shopping Cart Engagement Id** field.
3. Click **Next**.
4. Name the measure Engagement Count, and click **Apply**.
5. To save the aggregate node, click **Apply**.
6. Name the insight Individual Interactions Count.
    
    The Insight API Name field is auto-filled.
7. Click **Save and Enable**.