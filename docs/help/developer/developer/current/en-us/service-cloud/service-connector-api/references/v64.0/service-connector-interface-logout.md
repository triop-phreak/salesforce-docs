---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bee832c8c74f59429e09e1fcc3a88e3dfa2851f47047f3294c8e0f191b10a697
title: logout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-logout.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a33365b9a9359577d31a04c30e2037bf875b3f627e9c421182ccf4950cf00f34
products:
  - Service Cloud
---

# logout

Log out from the telephony system. You must implement this method, which is called when a rep logs out of the phone system from Omni-Channel.

## Signature

`logout() → Promise.<LogoutResult>`

**Returns:** [LogoutResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-logoutresult.md) — Represents a logout result type.

## See Also

- [_Service Cloud Voice for Partner Telephony Developer Guide:_ Develop a Telephony System Login Page](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_telephony_login_page.htm)
