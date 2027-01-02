---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c60ba3bddf31035323b06a5df4ef06d5b9f87d9072afdd4cd93d4e6960da8adc
title: logout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-logout.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 434f21cf032160e8806ae01444aed5543390dda2fadcef2dc4f59951b90f779b
products:
  - Service Cloud
---

# logout

Log out from the telephony system. You must implement this method, which is called when a rep logs out of the phone system from Omni-Channel.

## Signature

`logout() → Promise.<LogoutResult>`

**Returns:** [LogoutResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-logoutresult.md) — Represents a logout result type.

## See Also

- [_Service Cloud Voice for Partner Telephony Developer Guide:_ Develop a Telephony System Login Page](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_telephony_login_page.htm)
