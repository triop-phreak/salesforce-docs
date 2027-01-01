---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c08eac4ccdb6a776ee25c7a711ac4236dfc54ab4048f7d8c2f6a725658f40b6
title: Calculate API Calls Consumed by Salesforce Output Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_salesforce_output_calculate_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_salesforce_output_calculate_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c042940eebbf95c7f029dfbe042ac8b20743a0844a6b33e99329a17dabe6884c
description: When you use the Salesforce Output connector to push data from Salesforce Data Pipelines to another Salesforce org, you’re using part of that Salesforce org’s allotted Bulk API batch limit to receive the data.
products:
  - Cross Cloud
release: "264"
---
# Calculate API Calls Consumed by Salesforce Output Connector

When you use the Salesforce Output connector to push data from Salesforce Data Pipelines to another Salesforce org, you’re using part of that Salesforce org’s allotted Bulk API batch limit to receive the data.

The batch size used by the Salesforce Output Connector is 100 MB. The number of batches submitted for a data manipulation operation (insert, update, or upsert) depends on the size of the dataset divided by the batch size. Each batch consumes one API call. However, an additional batch may be used depending on data batching procedures. For example, to push a 500 MB dataset to a Salesforce org, you would consume 5 API calls, because 500 / 100 = 5. See [Bulk API and Bulk API 2.0 Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm) for information about your limits.