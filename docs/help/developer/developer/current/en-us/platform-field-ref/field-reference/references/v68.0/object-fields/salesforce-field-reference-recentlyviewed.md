---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afb7c6abfaee8cad683bede1cafc431292fb073ff1c14abd04d2a66dcfc5f712
title: RecentlyViewed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recentlyviewed.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recentlyviewed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b99b8aa642881730195b1764203e722689cae7328bf06da01a749cc0593c9dab
products:
  - Salesforce Platform
---

# RecentlyViewed

Represents records or list views that the current user has recently viewed or referenced (by viewing a related record). List views are available in API version 29.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RecentlyViewed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recentlyviewed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Alias`|Alias|string| |8| | |
|`Email`|Email|email| |80| | |
|`FirstName`|First Name|string| |40| | |
|`Id`|Recently Viewed ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`Language`|Language|picklist| |40| | |
|`LastName`|Last Name|string| |80| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NameOrAlias`|Name or Alias|string| |80| | |
|`NetworkId`|Network ID|reference| |18| | |
|`Phone`|Phone|phone| |40| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`RecordTypeId`|Record Type ID|reference| |18| | |
|`Title`|Title|string| |80| | |
|`Type`|Type|picklist| |40| | |
|`UserRoleId`|Role ID|reference| |18| | |

