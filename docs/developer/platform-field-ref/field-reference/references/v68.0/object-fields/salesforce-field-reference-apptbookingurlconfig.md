---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbdafc94ec35e51e0400b63e3b6c11570a0b0975f821a6ee97094befcc103fce
title: ApptBookingUrlConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apptbookingurlconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apptbookingurlconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27299db37c53add8b763a4d0a9527523f8db714a3491397230deba08acbbf123
products:
  - Salesforce Platform
---

# ApptBookingUrlConfig

Represents a collection of fields to set up the URL paths for appointment scheduling endpoints.

For more information, see ApptBookingUrlConfig in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalHeaders`|Additional Headers|textarea| |131072| | |
|`ApptBookingConfigId`|Intelligent Appointment Management Configuration ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`EndpointName`|Endpoint Name|picklist| |255| | |
|`Id`|Intelligent Appointment Management URL Configuration ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UrlPath`|URL Path|string| |80| | |

