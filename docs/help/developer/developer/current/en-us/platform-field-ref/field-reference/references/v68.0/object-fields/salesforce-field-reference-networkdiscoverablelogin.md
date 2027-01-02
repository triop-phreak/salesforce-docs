---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83d335552689458320ee0fbe109b82cfedce3d623b369ccffd9a9fc071278ff8
title: NetworkDiscoverableLogin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkdiscoverablelogin.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkdiscoverablelogin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49aba5cf2ade889e49495ccde4c0f64423b3b2e896351f4b1407977229ffa089
products:
  - Salesforce Platform
---

# NetworkDiscoverableLogin

Represents the Login Discoverable page from where customers and partners log in to an Experience Cloud site. Customers and partners are users with an External Identity license or any communities license for Experience Cloud. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkDiscoverableLogin](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkdiscoverablelogin.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexHandlerId`|Class ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExecuteApexHandlerAsId`|User ID|reference| |18| | |
|`Id`|Experience Discoverable Login Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NetworkId`|Network ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsernameLabel`|Username Label|string| |255| | |

