---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b1d69a07b91c4774b53b10f4d81c1883bc5f80b55f2300eb96a090a259f7fa6
title: TaxEngine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-taxengine.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-taxengine.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7097012fb7426c983fdf8d27a8a468534b04fa5b53df807b15c5064aa151c00b
products:
  - Salesforce Platform
---

# TaxEngine

A tax engine represents both an instance of a tax engine provider as well as the merchant credentials for that specific instance. When Subscription Management calculates tax on an order item, it sends a request through Subscription Management Tax Calculation API to an external tax engine. The Salesforce tax engine record contains information passed to the external tax engine, such as This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TaxEngine](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxengine.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomMetadataTypeApiName`|Custom Metadata Type API Name|string| |255| | |
|`DecisionTableId`|Decision Table ID|reference| |18| | |
|`Description`|Description|textarea| |1000| | |
|`ExternalReference`|External Reference|string| |255| | |
|`Id`|Tax Engine ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MerchantCredentialId`|Named Credential ID|reference| |18| | |
|`SellerCode`|Seller Code|string| |255| | |
|`Status`|Tax Engine Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxEngineAddress`|Tax Engine Address|address| | | | |
|`TaxEngineCity`|City|string| |40| | |
|`TaxEngineCountry`|Country|string| |80| | |
|`TaxEngineGeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`TaxEngineLatitude`|Latitude|double| | |18|15|
|`TaxEngineLongitude`|Longitude|double| | |18|15|
|`TaxEngineName`|Tax Engine Name|string| |255| | |
|`TaxEnginePostalCode`|Postal Code|string| |20| | |
|`TaxEngineProviderId`|Tax Engine Provider ID|reference| |18| | |
|`TaxEngineState`|State|string| |80| | |
|`TaxEngineStreet`|Street|textarea| |255| | |
|`TaxPrvdAccountIdentifier`|Tax Provider Account Identifier|string| |255| | |
|`Type`|Type|picklist| |255| | |

## TaxEngineHistory

History for tracked fields of TaxEngine.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Tax Engine History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`TaxEngineId`|Tax Engine ID|reference| |18| | |

