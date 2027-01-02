---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57eb665d6dbda4e655a8c4cecdd32cecaa10f1f92e2c9cc733fffd3ae89eaa58
title: CareRequestConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carerequestconfiguration.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carerequestconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae136fa9e18d7bd28fd7db1e52ee03ac971875583e8832eaabd2d0db925ebda5
products:
  - Salesforce Platform
---

# CareRequestConfiguration

Represents the details for a record type such as service request, drug request, or admission request. One or more record types can be associated with a care request.

For more information, see CareRequestConfiguration in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareRequestRecordType`|Care Request Record Type|string| |255| | |
|`CareRequestRecords`|Care Request Records|multipicklist| |4099|0| |
|`CareRequestType`|Care Request Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Care Request Configuration ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDefaultRecordType`|Default record type|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

