---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f79db4d96b862bd3fab1ddd69cc6a279631f4c441d2d723efa1ebf9287f0e3c
title: LoginIp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loginip.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loginip.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 306e7c5b7a6be79ddcdea9f3589f318e4cb67fb886852c2daa3d9282f1c51ac5
products:
  - Salesforce Platform
---

# LoginIp

Represents a validated IP address. This object is available in version 28.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LoginIp](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_loginip.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChallengeMethod`|Challenge Method|picklist| |40| | |
|`ChallengeSentDate`|Challenge SentDate|datetime| | | | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Login IP ID|id| |18| | |
|`IsAuthenticated`|IsAuthenticated|boolean| | | | |
|`SourceIp`|Source IP|string| |39| | |
|`UsersId`|User ID|reference| |18| | |

