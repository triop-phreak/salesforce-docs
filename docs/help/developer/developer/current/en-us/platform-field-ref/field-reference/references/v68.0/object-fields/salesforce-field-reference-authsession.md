---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad845d0556c5e8648809dfb69e5db8ca93f2994446dc6aea69ad5aefab21bf35
title: AuthSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-authsession.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-authsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f85a8c1b494f24856ee40fc85cb7ab28ea4797f7666aaa1abf185bcc0dfb3404
products:
  - Salesforce Platform
---

# AuthSession

The AuthSession object represents an individual user session in your organization. This object is available in versions 29.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AuthSession](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authsession.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created|datetime| | | | |
|`Id`|Auth Session ID|id| |18| | |
|`IsAssociatedWithJwtAccessToken`|Associated With Jwt|boolean| | | | |
|`IsCurrent`|Current Session|boolean| | | | |
|`LastModifiedDate`|Updated|datetime| | | | |
|`LoginGeoId`|Login Geo Data ID|reference| |18| | |
|`LoginHistoryId`|Login History ID|reference| |18| | |
|`LoginSubType`|Login Subtype|picklist| |40| | |
|`LoginType`|Login|picklist| |40| | |
|`LogoutUrl`|Logout URL|string| |1500| | |
|`NumSecondsValid`|Valid For|int|9| | | |
|`ParentId`|Auth Session ID|reference| |18| | |
|`SessionSecurityLevel`|Session Security Level|picklist| |40| | |
|`SessionType`|Session Type|picklist| |40| | |
|`SourceIp`|Source IP|string| |39| | |
|`UserType`|User Type|picklist| |40| | |
|`UsersId`|User ID|reference| |18| | |

