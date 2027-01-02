---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddcf06c0cb214eb3366275068cc0e26c4ce69b3a5f943a1dc2b73d3efa22b522
title: NetworkEmailTmplAllowlist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkemailtmplallowlist.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkemailtmplallowlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc3d20cf8d40f2b5ca85ca4cd0159f8485b7ed5304f483e03ffaffbc4b90e7d1
products:
  - Salesforce Platform
---

# NetworkEmailTmplAllowlist

Represents an allowlist for the one-time password (OTP) email templates that are sent to end users during the Headless Registration Flow, the Headless Passwordless Login Flow, and the Headless Forgot Password Flow. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkEmailTmplAllowlist](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkemailtmplallowlist.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmailTemplateId`|Email Template ID|reference| |18| | |
|`Id`|Oauth EmailTemplate AllowList for Headless Flows ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NetworkId`|Network ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

