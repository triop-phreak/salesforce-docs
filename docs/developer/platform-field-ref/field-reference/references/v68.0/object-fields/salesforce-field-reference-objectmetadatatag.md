---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f74d13ce20266e5c0915296ee1c17581c931d7d21111d1679d62346abe1ea01e
title: ObjectMetadataTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectmetadatatag.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectmetadatatag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 492b27778ed00e73d3bff8298aecfceefbeceb1c4a8109a5f22d5112f9889d02
products:
  - Salesforce Platform
---

# ObjectMetadataTag

Represents a meta tag for a store page. Meta tags in HTML documents provide structured data used by search engines for ranking and to show content in search results. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ObjectMetadataTag](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_objectmetadatatag.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Object Metadata Tag ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Language|string| |8| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RecordId`|Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TagType`|Tag Type|picklist| |255| | |
|`Value`|Text|textarea| |255| | |

