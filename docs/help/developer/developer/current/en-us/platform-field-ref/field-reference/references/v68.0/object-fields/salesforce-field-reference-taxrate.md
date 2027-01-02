---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ef62f399a1f6ffdb26a0e91467d6707bcfb9004482274735d43601e7bcb2a18
title: TaxRate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-taxrate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-taxrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab99b3082e7a2e4f192f2e65cbb74c2927a9399cd31cedf98904b87eda9fb5e6
products:
  - Salesforce Platform
---

# TaxRate

Represents a tax rate for a tax code and country. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TaxRate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxrate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationBasis`|Application Basis|picklist| |255| | |
|`City`|City|string| |255| | |
|`Country`|Country|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndDate`|End Date|date| | | | |
|`FlatTaxAmount`|Flat Tax Amount|double| | |18|2|
|`GeoCountryId`|Geo Country ID|reference| |18| | |
|`GeoStateId`|Geo State ID|reference| |18| | |
|`Id`|Tax Rate ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|int|9| | | |
|`ProductCode`|Product Code|string| |80| | |
|`Rate`|Tax Rate %|double| | |9|6|
|`RateUsageType`|Rate Application|picklist| |255| | |
|`StartDate`|Start Date|date| | | | |
|`State`|State|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxCode`|Tax Code|string| |80| | |
|`ZipCode`|Zip Code|string| |20| | |

## TaxRateShare

Sharing for TaxRate.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

