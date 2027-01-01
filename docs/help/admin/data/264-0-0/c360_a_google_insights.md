---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 295c6504dec341314c72facfc50c25d3686322785f60b72b85340e8b6852860d
title: Google Audience Insights in Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_google_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_google_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4f3ddba30fb28f4926359a71973e788a65fe025f9783ad74d5cab472018ca47
description: Delve into your customers’ unique characteristics, interests, and behaviors with insights from a Google audience report within Data 360. After you activate a segment, Google generates an audience report in 5–7 days. The report provides insights into demographics, customers who are actively researching products and their affinity groups based on their lifestyle, long-term buying habits, and interests.
products:
  - Data 360
release: "264"
---
# Google Audience Insights in Activation

Delve into your customers’ unique characteristics, interests, and behaviors with insights from a Google audience report within Data 360. After you activate a segment, Google generates an audience report in 5–7 days. The report provides insights into demographics, customers who are actively researching products and their affinity groups based on their lifestyle, long-term buying habits, and interests.

## Report Scores

The report generates scores by comparing the activated segment membership population, known as the Customer Match audience, with the average Google user population in a particular country. The scores represent the likelihood of members within the Customer Match audience being part of a specific demographic or behavioral category.

Demographics categorize the members based on age and gender. The In-Market category shows customers who are actively researching products, so potentially in the market for specific services or products. Affinity categorizes customers who exhibit specific characteristics.

For the In-Market and Affinity categories, the report includes up to 20 scores. The insights selected are based on the top 20 highest scores.

## Considerations and Privacy

To qualify for audience insights reporting, the activated audience must have more than 1,000 users. Google updates the report when there’s a major change to the segment membership. At least 50% of an audience must be associated with one country for Google to generate an insights report.

To make sure that insights remain anonymous and can’t be linked back to individuals, Google implements privacy safeguards. Some of the privacy measures include:

- Category redaction: In certain cases, high-indexing categories are excluded from a report if the user population is considered too small. This exclusion preserves user privacy.
- Differential privacy: To protect individual membership records without significantly impacting reporting results, Google employs algorithms that add randomized noise to the reports. As a result, insights scores are considered approximations and can exhibit slight fluctuations over time.

#### See Also

- [_Salesforce Help_: Create an External Activation Target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5&language=en_US)
- [_Salesforce Help_: Create an Activation for an External Platform](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5&language=en_US)