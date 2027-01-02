---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19ef255f891cbdff0ac3826756799bedcea9710da5e5090d50661a6f17f23e27
title: InsPolicyCoverageNetwork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inspolicycoveragenetwork.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inspolicycoveragenetwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 317795d69aa986fa6d4072f64eff74877dd98def1aa73fcbf71c918955b44fe7
products:
  - Salesforce Platform
---

# InsPolicyCoverageNetwork

Represents information about the insurance policy coverage network. This object is available in API version 62 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsPolicyCoverageNetwork in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Insurance Policy Coverage Network ID|id| |18| | |
|`InsurancePolicyCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Tier Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TierType`|Tier Type|picklist| |255| | |

## InsPolicyCoverageNetworkHistory

History for tracked fields of InsPolicyCoverageNetwork.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Coverage Network History ID|id| |18| | |
|`InsPolicyCoverageNetworkId`|Insurance Policy Coverage Network ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

