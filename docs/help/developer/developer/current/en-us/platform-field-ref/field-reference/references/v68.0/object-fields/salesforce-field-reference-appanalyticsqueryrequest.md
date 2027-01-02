---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b317aba7867ea2f34473abf2641f95347be0d6f1a23027c61a067705f4403561
title: AppAnalyticsQueryRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appanalyticsqueryrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appanalyticsqueryrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc80abb92f8eca70c9fa6110ea0064abce6e9a31f1d58f98554e3dcd721fd6de
products:
  - Salesforce Platform
---

# AppAnalyticsQueryRequest

Represents a request for AppExchange App Analytics data.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AppAnalyticsQueryRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appanalyticsqueryrequest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AvailableSince`|Available Since|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Data Type|picklist| |255| | |
|`DownloadExpirationTime`|Download Expiration Time|datetime| | | | |
|`DownloadSize`|Download File Size|long|18| | | |
|`DownloadUrl`|Download URL|textarea| |8096| | |
|`EndTime`|End Time|datetime| | | | |
|`ErrorMessage`|Error Message|string| |255| | |
|`FileCompression`|File Compression|picklist| |255| | |
|`FileType`|File Type|picklist| |255| | |
|`Id`|App Analytics Query Request ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Number|string| |255| | |
|`OrganizationIds`|Organization IDs|string| |255| | |
|`PackageIds`|Package IDs|string| |255| | |
|`QuerySubmittedTime`|Query Submitted Time|datetime| | | | |
|`RequestState`|Request State|picklist| |255| | |
|`StartTime`|Start Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

