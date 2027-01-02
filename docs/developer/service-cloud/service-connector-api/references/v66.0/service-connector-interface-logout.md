---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0baa4d91fb975b2bbab83f38b3e719efff18946acd8fec3afb073ff2d8aea1a5
title: logout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-logout.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd704a5495dd5e7e25575b95ee400a28aaf951a5120f91234bb9030a0c204cda
products:
  - Service Cloud
---

# logout

Log out from the telephony system. You must implement this method, which is called when a rep logs out of the phone system from Omni-Channel.

## Signature

`logout() → Promise.<LogoutResult>`

**Returns:** [LogoutResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-logoutresult.md) — Represents a logout result type.

## See Also

- [_Service Cloud Voice for Partner Telephony Developer Guide:_ Develop a Telephony System Login Page](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_telephony_login_page.htm)
