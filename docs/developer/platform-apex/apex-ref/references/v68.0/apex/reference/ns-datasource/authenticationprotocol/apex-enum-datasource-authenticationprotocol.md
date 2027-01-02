---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd1155ab74b1cfeb2161d65bde3ff3aafcc17ffcaa50f72e5805563bbdc6f466
title: AuthenticationProtocol Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/authenticationprotocol/apex-enum-datasource-authenticationprotocol.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-datasource-authenticationprotocol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c1c5f873521c830501e1591eeb396b18bc3dabe8a3164976a449f33e0c2ad3d
products:
  - Salesforce Platform
---

# AuthenticationProtocol Enum

Determines what type of credentials are used to authenticate to the external system.



## Enum Values

The following are the values of the `DataSource.AuthenticationProtocol` enum.

|Value|Description|
|-----|-----------|
|`NONE`|No credentials are used to authenticate to the external system.|
|`OAUTH`|OAuth 2.0 is used to authenticate to the external system.|
|`PASSWORD`|A username and password are used to authenticate to the external system.|

