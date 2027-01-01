---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd1a10540220c6aa28cf88de731cad032f4050f8dbee8fbf75bfb0df01ac1d89
title: Mapping Measurements with a Pacing Period
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_pacing_dimensions_pacing_period.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_pacing_dimensions_pacing_period.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c05c604df002088ea4861f274b06833b1ee89cf5421e25288ec77ed9133ce5c3
description: When using a pacing period, it’s important to map the measurements correctly. For example, if you map impressions or clicks, their type is Integer. However, mapping an Integer type can result in the calculation being rounded down. You can avoid miscalculations by using a delivery custom metric.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Mapping Measurements with a Pacing Period

When using a pacing period, it’s important to map the measurements correctly. For example, if you map impressions or clicks, their type is Integer. However, mapping an Integer type can result in the calculation being rounded down. You can avoid miscalculations by using a delivery custom metric.

For example, you have 400 impressions for January 2018 and you’re using pacing to spread the impressions over the month. When you calculate the impressions per day (400/31=12), the results aren’t correct because 12\*31=372, so you’ve lost 28 impressions. The results are even more incorrect when working with a smaller amount of data.

However, if you use the Delivery Custom Metric instead, which is a Double type, the data is correct.

![pacing\_example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_pacing_example.png)

This is how the data appears.

![pacing\_results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_pacing_results.png)