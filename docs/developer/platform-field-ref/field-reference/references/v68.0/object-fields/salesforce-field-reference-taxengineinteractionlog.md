---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d9b4ffd48e7c70d073e7ae80d24b4b8e2b9254d29c295ecee4dbd049fabb969
title: TaxEngineInteractionLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-taxengineinteractionlog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-taxengineinteractionlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72e6e3271dbc2d9eb0539fa2e26e3f76a6b4d302d093bf77ebab1c4b4b43d57d
products:
  - Salesforce Platform
---

# TaxEngineInteractionLog

A record of a communication with an external tax engine following a tax calculation request. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TaxEngineInteractionLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxengineinteractionlog.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DocumentCode`|Document Code|string| |64| | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`Id`|Tax Engine Interaction Log ID|id| |18| | |
|`InteractionHttpStatusCode`|Interaction HTTP Status Code Tax|int|9| | | |
|`InteractionType`|Interaction Type|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ReferenceEntity`|Reference Entity|string| |32| | |
|`RequestBody`|Request Body|base64| | | | |
|`RequestContentType`|Request Content Type|picklist| |255| | |
|`RequestLength`|Request Length|int|9| | | |
|`RequestName`|Request Name|string| |40| | |
|`RequestTaxTransactionType`|Request Tax Transaction Type|picklist| |255| | |
|`ResponseBody`|Response Body|base64| | | | |
|`ResponseContentType`|Response Content Type|picklist| |255| | |
|`ResponseLength`|Response Length|int|9| | | |
|`ResponseName`|Response Name|string| |40| | |
|`ResponseTaxTransactionType`|Response Tax Transaction Type|picklist| |255| | |
|`ResultCode`|Result Code|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxEngineId`|Tax Engine ID|reference| |18| | |
|`TaxEngineInteractionLogNumber`|Tax Engine Interaction Log Number|string| |255| | |

