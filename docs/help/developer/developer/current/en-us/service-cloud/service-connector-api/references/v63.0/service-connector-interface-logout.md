---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f7ef372b6559a24e723e9fb7e32a7d97127cee82c7f228f20755cd151bca006
title: logout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-logout.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04d65f61791ff20c06656d027a6ade2ffd1bfd5f9b2f088fd879399b678c66e6
products:
  - Service Cloud
---

# logout

Log out from the telephony system. You must implement this method, which is called when an agent logs out of the phone system from Omni-Channel.

## Signature

`logout() → Promise.<GenericResult>`

**Returns:** [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-genericresult.md) — Represents a generic result type for a Connector API function.

## See Also

- [_Service Cloud Voice for Partner Telephony Developer Guide:_ Develop a Telephony System Login Page](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_telephony_login_page.htm)
