---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d0f2b0822f04cc45ca80fcfe9f18eae2171d9a2610407dced2157a45e34820d
title: Quota Availability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-quota-availability.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-quota-availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b935a50c18ccf0dbf2840b22717e58a5968211e74938c23e4cce6e5f16b93986
products:
  - Health
---

# Quota Availability

Output representation of a list of available quotas, and their start and end dates for a work type.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`workTypeId`|String|ID of the work type.|Small, 60.0|60.0|
|`availabilityRangeList`|[Quota Availability Date Range](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-quota-availability-date-range.md)|Date range of the available quotas.|Small, 60.0|60.0|

