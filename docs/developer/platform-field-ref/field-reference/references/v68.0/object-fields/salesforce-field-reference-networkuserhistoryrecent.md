---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63b4b31a1f637614d0582566906aca804953c69de75b4b66e02e3519610e0afa
title: NetworkUserHistoryRecent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkuserhistoryrecent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkuserhistoryrecent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc7df9ba7d8ef0c652c91579751d7f19ab54f355a10ae57839df11f2a2807183
products:
  - Salesforce Platform
---

# NetworkUserHistoryRecent

Represents an Experience Cloud site user’s history of accessed records. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkUserHistoryRecent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkuserhistoryrecent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessTimestamp`|Access Timestamp|datetime| | | | |
|`ActionType`|Action Type|picklist| |255| | |
|`CombinedIdField`|Combined ID field|string| |45| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DomainName`|Domain Name|string| |255| | |
|`FeedCommentId`|Feed Comment ID|reference| |18| | |
|`FeedItemId`|Feed Item ID|reference| |18| | |
|`Id`|Network User History Recent ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NetworkId`|Network ID|reference| |18| | |
|`NetworkUserId`|User ID|reference| |18| | |
|`RecordId`|Record ID|reference| |18| | |
|`RecordKeyPrefix`|Record Key Prefix|string| |3| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Url`|URL|string| |255| | |
|`UserType`|User Type|picklist| |255| | |

