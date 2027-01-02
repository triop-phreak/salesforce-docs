---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c77708369fab1b1f0a013febc4ef6bd7ef3787c81101d8dde288d9e387020d1
title: LightningUsageByPageMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-lightningusagebypagemetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-lightningusagebypagemetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 637a5de5e9c5277134f709bd3569c097dc2c59e7c1ce4fba7c411f8d2ead26eb
products:
  - Salesforce Platform
---

# LightningUsageByPageMetrics

Represents standard pages users viewed most frequently in Lightning Experience. This object is available in API version 43.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LightningUsageByPageMetrics](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_lightningusagebypagemetrics.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CoresBin2To4`|CoresBin2To4|int|9| | | |
|`CoresBin4To8`|CoresBin4To8|int|9| | | |
|`CoresBinOver8`|CoresBinOver8|int|9| | | |
|`CoresBinUnder2`|CoresBinUnder2|int|9| | | |
|`DownlinkBin3To5`|DownlinkBin3To5|int|9| | | |
|`DownlinkBin5To8`|DownlinkBin5To8|int|9| | | |
|`DownlinkBin8To10`|DownlinkBin8To10|int|9| | | |
|`DownlinkBinOver10`|DownlinkBinOver10|int|9| | | |
|`DownlinkBinUnder3`|DownlinkBinUnder3|int|9| | | |
|`EptBin3To5`|EptBin3To5|int|9| | | |
|`EptBin5To8`|EptBin5To8|int|9| | | |
|`EptBin8To10`|EptBin8To10|int|9| | | |
|`EptBinOver10`|EptBinOver10|int|9| | | |
|`EptBinUnder3`|EptBinUnder3|int|9| | | |
|`Id`|Lightning Usage By Page Metrics ID|id| |18| | |
|`MetricsDate`|Metrics Date|date| | | | |
|`PageName`|Page Name|string| |40| | |
|`RecordCountEPT`|Record Count EPT|int|9| | | |
|`RttBin50To150`|RttBin50To150|int|9| | | |
|`RttBinOver150`|RttBinOver150|int|9| | | |
|`RttBinUnder50`|RttBinUnder50|int|9| | | |
|`SumEPT`|Sum EPT|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCount`|Total Count|int|9| | | |
|`UserId`|User ID|reference| |18| | |

