---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bfb6acde43653468b36e910f136e51cb36f3a86a1bc24344d42efc23b898819
title: logout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-logout.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 253991d8d949a83b91d4cebadb4ab7ef496137f09f35a3c288621b134e470d0b
products:
  - Service Cloud
---

# logout

Log out from the telephony system. You must implement this method, which is called when a rep logs out of the phone system from Omni-Channel.

## Signature

`logout() → Promise.<LogoutResult>`

**Returns:** [LogoutResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-logoutresult.md) — Represents a logout result type.

**See Also**

- [_Salesforce Voice with Partner Telephony Developer Guide:_ Develop a Telephony System Login Page](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_telephony_login_page.htm)
