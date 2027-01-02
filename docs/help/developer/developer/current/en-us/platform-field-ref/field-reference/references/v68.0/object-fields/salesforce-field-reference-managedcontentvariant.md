---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54a44b1eeb063f4dc15526b1236006afb94cef4f900d4e5ace742b1a949336ca
title: ManagedContentVariant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-managedcontentvariant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-managedcontentvariant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 469cb7d3e0ec7868d1d5a15a525af034200f0a871b88a6f7bf03b27ae3badc60
products:
  - Salesforce Platform
---

# ManagedContentVariant

Represents a variant of a managed content item. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ManagedContentVariant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_managedcontentvariant.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentTypeFullyQualifiedName`|Content Type Fully Qualified Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`HasLocks`|Locked for Updates|boolean| | | | |
|`Id`|Managed Content Variant ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Is Primary Variant|boolean| | | | |
|`IsPublished`|Published|boolean| | | | |
|`IsReady`|Ready to Publish|boolean| | | | |
|`Language`|Language|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ManagedContentId`|Managed Content ID|reference| |18| | |
|`ManagedContentKey`|Content Key|string| |80| | |
|`ManagedContentVariantStatus`|Status|picklist| |255| | |
|`Name`|Title|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UrlName`|Content Slug|string| |80| | |
|`VariantType`|Variant Type|picklist| |255| | |

