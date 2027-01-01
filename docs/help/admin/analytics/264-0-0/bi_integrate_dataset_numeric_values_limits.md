---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53a3d43e09c235b37a7c6e224c775f8af6778b5ab2d7eb777b1f0256a81a3035
title: Range Limits for Numeric Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_dataset_numeric_values_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataset_numeric_values_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6b4357dc8836b2c3f1dad9286127dd328ebdc9a6532309aaff55bfce55def07
description: The maximum numeric value that can be stored in a dataset is 576,460,752,303,423,488 and the minimum numeric value is -576,460,752,303,423,488.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Range Limits for Numeric Values

The maximum numeric value that can be stored in a dataset is 576,460,752,303,423,488 and the minimum numeric value is -576,460,752,303,423,488.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)

Warning If a numeric value is not within this range, you can receive unexpected results. For example, if you try to load the value 3.7E-17 with a scale of 17 into a dataset, CRM Analytics tries to store the value as 370000000000000000. However, because this value exceeds the maximum, CRM Analytics fails to load the entire row. In addition, if you perform a query that aggregates measures (such as a sum or group by) and the resulting value exceeds the maximum, the value overflows and CRM Analytics returns an incorrect result.