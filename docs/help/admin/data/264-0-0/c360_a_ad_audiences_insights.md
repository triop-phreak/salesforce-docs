---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b49e4e997ff15db39b0290b250668f048543eaeb2a7e30d0cc2aaae52ab6294
title: Audience Insights from Ad Audiences Partner Platforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ad_audiences_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 092f7e46e2bc26823bdbd3c36f6c6f468fb6533469ff97cdbd40be23f0e75507
description: Capture detailed customer insights from external platforms in Data 360. This capability provides demographic data and affinity groups based on activated segments. The insights are stored in the Insights DMO, which also tracks audience match count and updates every 48 hours.
products:
  - Data 360
release: "264"
---
# Audience Insights from Ad Audiences Partner Platforms

Capture detailed customer insights from external platforms in Data 360. This capability provides demographic data and affinity groups based on activated segments. The insights are stored in the Insights DMO, which also tracks audience match count and updates every 48 hours.

See [Audience Match Count for Advertising Activations](https://help.salesforce.com/s/articleView?id=data.c360_a_audience_insights_match_count.htm&type=5&language=en_US).

These platforms support audience insights in Data 360:

- Google Ads Insights
- LinkedIn Insights
- Amazon Insights

## Considerations

- Audience insights are generated automatically after you activate a segment to a supported platform. No separate activation step is required to receive insights.
- Insights are stored in the Audience Insights DMO, which updates every 48 hours and retains records for the previous 90 days.
- A minimum audience size threshold must be met before a platform generates insight data. Segments that are lower than the threshold don't produce reports.
- Each supported platform reports different dimensions. Refer to the platform-specific documentation for details on each report.
- You can query the Audience Insights DMO using Data Explorer, Query Editor, SOQL, ANSI SQL, or connected reporting tools such as Tableau.

- **[Amazon Ads and Amazon Marketing Cloud Insights in Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_amazon_ads_and_amazon_marketing_cloud_insights_in_activation.htm&release=264.0.0&type=5)**  
    Delve into your customers’ unique characteristics, interests, and behaviors with Amazon Marketing Cloud (AMC) audience insights reporting. When you activate a segment to Amazon Ads AMC, an audience report is generated. The report provides demographic insights on customers who are actively researching products and their affinity groups based on lifestyle, long-term buying habits, and interests.
- **[Google Audience Insights in Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_google_insights.htm&release=264.0.0&type=5)**  
    Delve into your customers’ unique characteristics, interests, and behaviors with insights from a Google audience report within Data 360. After you activate a segment, Google generates an audience report in 5–7 days. The report provides insights into demographics, customers who are actively researching products and their affinity groups based on their lifestyle, long-term buying habits, and interests.
- **[Audience Insights Data Model Object in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_audience_insights_data_model_object.htm&release=264.0.0&type=5)**  
    The Audience Insights data model object (DMO) provides insights into the audiences that you’ve activated on Google advertising platforms with the Ad Audiences connector. You can retrieve records from multiple activated audiences and delve into their similarities and differences. The DMO is updated every 48 hours and stores audience insights records for the previous 90 days, enabling you to track the long-term impact of a campaign and how your audiences evolve.