---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be998439bd48f7e7b95e76fcccb04eeab1a5e2fd7cb7887700b55b98795cbdfd
title: ObjectRelatedUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectrelatedurl.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectrelatedurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4812164280419a56da0c88005e3637821e45248862f15ede519ca0d70de7875a
products:
  - Salesforce Platform
---

# ObjectRelatedUrl

Represents a URL slug for a Product or Category page on a B2B Commerce or D2C Commerce LWR site, or a custom object, account, or contact page on an enhanced LWR Experience Cloud site. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ObjectRelatedUrl](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_objectrelatedurl.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Object Related URL ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LanguageCode`|Language Code|string| |8| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ParentId`|Parent ID|reference| |18| | |
|`Scope`|Scope|string| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueIndex`|Unique Index|string| |291| | |
|`UrlName`|URL Name|string| |150| | |

