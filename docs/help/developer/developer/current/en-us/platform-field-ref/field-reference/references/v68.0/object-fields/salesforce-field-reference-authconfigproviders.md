---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2a71076ee17bf809284451fa3989ad7ada4f3435f51954e43ab4dc0af35be1a
title: AuthConfigProviders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-authconfigproviders.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-authconfigproviders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98cb90b86e8bb2f2edae06ae7c6b9c22d51277d470b39c0ddf8bc0bd756568b2
products:
  - Salesforce Platform
---

# AuthConfigProviders

Represents an authentication provider that’s configured in an organization. AuthConfigProviders is a child of the AuthConfig object. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AuthConfigProviders](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authconfigproviders.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthConfigId`|Auth Config ID|reference| |18| | |
|`AuthProviderId`|Authentication Provider ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Auth Config Provider ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

