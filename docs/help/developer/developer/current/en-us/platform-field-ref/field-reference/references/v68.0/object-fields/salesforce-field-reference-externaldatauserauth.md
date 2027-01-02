---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58c269410e253686171f5de1b827126e044d78bfa8baf3221abc24c189319980
title: ExternalDataUserAuth
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-externaldatauserauth.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-externaldatauserauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 557b2c9e9c00442d4edbf679326deb0d6d74863f3165ffae567036a5cf78370e
products:
  - Salesforce Platform
---

# ExternalDataUserAuth

Stores authentication settings for a Salesforce user to access an external system. The external system must be defined in an external data source or a named credential that’s configured to use per-user authentication. This object is available in API version 27.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ExternalDataUserAuth](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_externaldatauserauth.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthProviderId`|Authentication Provider ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalDataSourceId`|External Data Source ID|reference| |18| | |
|`Id`|External Data User Authentication ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Password`|Password|textarea| |6000| | |
|`Protocol`|Authentication Protocol|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

