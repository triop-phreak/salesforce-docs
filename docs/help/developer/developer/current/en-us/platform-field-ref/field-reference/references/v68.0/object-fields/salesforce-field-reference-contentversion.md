---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8647af8de9b5b32656f4dbc6499740487dc414394e9d7cb5e00f1e4b433c699
title: ContentVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37da6d622971ca487f70eed527336421cc2f58b82063ae277f68001bd7d1edea
products:
  - Salesforce Platform
---

# ContentVersion

Represents a specific version of a document in Salesforce CRM content or Salesforce Files. This object is available in versions 17.0 and later for Salesforce CRM content documents. This object is available in versions 20.0 and later for Salesforce Files.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentversion.htm) in the *Consumer Goods Cloud Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Checksum`|Checksum|string| |50| | |
|`ContentBodyId`|Content Body ID|reference| |18| | |
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`ContentLocation`|Content Location|picklist| |40| | |
|`ContentModifiedById`|User ID|reference| |18| | |
|`ContentModifiedDate`|Content Modified Date|datetime| | | | |
|`ContentSize`|Size|int|9| | | |
|`ContentSizeLong`|Size|long|18| | | |
|`ContentUrl`|Content URL|url| |1333| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |1000| | |
|`ExternalDataSourceId`|External Data Source ID|reference| |18| | |
|`ExternalDocumentInfo1`|External Document Info1|string| |1000| | |
|`ExternalDocumentInfo2`|External Document Info2|string| |1000| | |
|`FeaturedContentBoost`|Featured Content Boost|int|9| | | |
|`FeaturedContentDate`|Featured Content Date|date| | | | |
|`FileExtension`|File Extension|string| |40| | |
|`FileType`|File Type|string| |20| | |
|`FirstPublishLocationId`|First Publish Location ID|reference| |18| | |
|`Id`|Content Version ID|id| |18| | |
|`IsAssetEnabled`|Asset File Enabled|boolean| | | | |
|`IsDeleted`|Is Deleted|boolean| | | | |
|`IsLatest`|Is Latest|boolean| | | | |
|`IsMajorVersion`|Major Version|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MalwareScanDate`|Malware Scan Date|datetime| | | | |
|`MalwareScanStatus`|Malware Scan Status|picklist| |40| | |
|`NegativeRatingCount`|Negative Rating Count|int|9| | | |
|`NetworkId`|Network ID|reference| |18| | |
|`Origin`|Content Origin|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PathOnClient`|Path On Client|string| |500| | |
|`PositiveRatingCount`|Positive Rating Count|int|9| | | |
|`PublishStatus`|Publish Status|picklist| |40| | |
|`RatingCount`|Rating Count|int|9| | | |
|`ReasonForChange`|Reason For Change|string| |1000| | |
|`SharingOption`|Prevent others from sharing and unsharing|picklist| |40| | |
|`SharingPrivacy`|File Privacy on Records|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TagCsv`|Tags|textarea| |2000| | |
|`TextPreview`|Text Preview|string| |255| | |
|`Title`|Title|string| |255| | |
|`VersionData`|Version Data|base64| | | | |
|`VersionDataUrl`|Version Data URL|string| |255| | |
|`VersionNumber`|Version Number|string| |20| | |

## ContentVersionHistory

Represents the history of a specific version of a document. This object is available in version 17.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentVersionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentversionhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentVersionId`|Content Version ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Content Version ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

