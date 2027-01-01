---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bedb02290a8cb925f62a4f5424256f0d596d2509d59725c52eab837555ddd8a6
title: Applying Pacing Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_pacing_dimensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_pacing_dimensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f1c8dd9a8bcdb1c76fcb37925716308f853f81ab371ee4cea10485d6e1e66f6
description: When viewing periodic data at a daily level, the data appears as spikes of metrics on the first day of the week or month. To avoid data spikes, you can map one or more pacing dimensions to the data stream. Pacing equally divides periodic data into multiple chunks of rows and spreads the chunks over the selected time period. Because pacing creates multiple new rows across the time period, using a pacing dimension can increase your row count.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Applying Pacing Dimensions

When viewing periodic data at a daily level, the data appears as spikes of metrics on the first day of the week or month. To avoid data spikes, you can map one or more pacing dimensions to the data stream. Pacing equally divides periodic data into multiple chunks of rows and spreads the chunks over the selected time period. Because pacing creates multiple new rows across the time period, using a pacing dimension can increase your row count.

- **[Mapping Measurements with a Pacing Period](https://help.salesforce.com/s/articleView?id=mktg.dato_pacing_dimensions_pacing_period.htm&release=264.0.0&type=5)**  
    When using a pacing period, it’s important to map the measurements correctly. For example, if you map impressions or clicks, their type is Integer. However, mapping an Integer type can result in the calculation being rounded down. You can avoid miscalculations by using a delivery custom metric.
- **[Map a Pacing Dimension](https://help.salesforce.com/s/articleView?id=mktg.dato_pacing_dimensions_map.htm&release=264.0.0&type=5)**  
    A pacing dimension divides data into shorter time periods to avoid data spikes. Map a pacing dimension according to the way your data is brought in. For example, if your data stream uses only the start date, map the Start Date to the Day dimension and then set the pacing period.