---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b83a01e2e200169a06c491f85696f10b7625b421a644b4ab411a2bcb37a25f52
title: logout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-logout.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4b7c7c943a35007a0f528c9230905bd698f5f8fe9e88e4f47e3a30d0d0eaf8b
products:
  - Service Cloud
---

# logout

Log out from the telephony system. You must implement this method, which is called when a rep logs out of the phone system from Omni-Channel.

## Signature

`logout() → Promise.<LogoutResult>`

**Returns:** [LogoutResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-logoutresult.md) — Represents a logout result type.

**See Also**

- [_Salesforce Voice with Partner Telephony Developer Guide:_ Develop a Telephony System Login Page](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_telephony_login_page.htm)
