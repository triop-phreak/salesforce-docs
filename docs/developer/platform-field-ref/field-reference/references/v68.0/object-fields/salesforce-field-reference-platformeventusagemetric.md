---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 572c3d22a62b5ea8bc3cc44776125012cff12ecc228138482ba4e1fd402a3380
title: PlatformEventUsageMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-platformeventusagemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-platformeventusagemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: befd5f6b492b98006dbd2139762a6e2f820eda84a7beb02b205fbd869940f9c5
products:
  - Salesforce Platform
---

# PlatformEventUsageMetric

Contains usage data for event publishing and delivery to CometD and Pub/Sub API clients, empApi Lightning components, and event relays. If Enhanced Usage Metrics isn't enabled, usage data is available for the last 24 hours, ending at the last hour, and for historical daily usage. In API 58.0 and later, you can enable Enhanced Usage Metrics to get usage data by event name and client for granular time intervals. PlatformEventUsageMetric contains separate usage metrics for platform events and change data capture events. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PlatformEventUsageMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_platformeventusagemetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`EndDate`|End Date|datetime| | | | |
|`ExternalId`|External ID|string| |255| | |
|`Id`|Platform Event Usage Metric ID|id| |18| | |
|`Name`|Metric Name|picklist| |255| | |
|`StartDate`|Start Date|datetime| | | | |
|`Value`|Metric Value|long|18| | | |

