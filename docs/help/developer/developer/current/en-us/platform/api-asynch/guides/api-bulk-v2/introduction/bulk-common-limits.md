---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c6730a1d621b6a307688512395b9e601cbc8a7956bc02d706c99ce728187452
title: Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/introduction/bulk-common-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-common-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1a83c897fc0f091177b81a35b941f31b67e51594f266f765aa07e984f930698
products:
  - Salesforce Platform
---

# Limits

Learn about the importance of limits, and compare the limits and allocations of Bulk API 2.0 and Bulk API. For Bulk API 2.0, we simplified limits, which are available to clients via the REST API `/limits` endpoint.

## Considering Limits

Limits are in place to ensure optimal performance for all customers and to provide fair access to system resources. Each org is only able to handle a certain number of API requests within a 24-hour period. Budget your overall API consumption to account for what each integration does against the org.

Questions that might help to plan for limits:

- How many other integrations are making API requests into your org?
- How close does your org come to reaching its entitled request limit each day?
- How many API requests per day would be required in order to address your use cases and data volume?
- Of the APIs that could do the job you’re planning, what are their limits characteristics?

So consider both what your new implementation is attempting to do as well as what existing integrations are doing to make sure your workloads won’t be interrupted.

Most limits for Bulk API 2.0, such as

- Batch allocations
- General limits
- Ingest limits
- Query limits

are described in [Bulk API and Bulk API 2.0 Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm). Additional limits specific to Bulk API 2.0 are called out in this topic.

## Per-Transaction Apex Limits

For Bulk API and Bulk API 2.0 transactions, the effective limit is the higher of the synchronous and asynchronous limits. Limits are detailed in [Per-Transaction Apex Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) in _Apex Developer Guide_. For example, the maximum number of Bulk Apex jobs added to the queue with `System.enqueueJob` is the synchronous limit (50), which is higher than the asynchronous limit (1).

**Maximum CPU Time Limit**

Bulk API and Bulk API 2.0 processes consume a _unique_ governor limit for CPU time on Salesforce Servers, isolated from the generic per-transaction Apex limit for maximum CPU time.

| Description                                                              | Value               |
| ------------------------------------------------------------------------ | ------------------- |
| Maximum CPU time on the Salesforce servers for Bulk API and Bulk API 2.0 | 60,000 milliseconds |
