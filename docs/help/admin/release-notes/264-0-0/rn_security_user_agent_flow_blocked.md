---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0f50768156717962ad64bcbdb02f8b6ac91b71040ec6f33030424a722433412
title: OAuth User-Agent and Hybrid User-Agent Flows Are Blocked in New Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_user_agent_flow_blocked.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_user_agent_flow_blocked.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fda49dfec049cf2a0ab1dd2fbe87ea4feae92f94c31ae3b23bb6b6725e855fa8
description: To support the retirement of the OAuth user-agent and hybrid user-agent flows, Salesforce blocks these flows in new orgs. If you try to use the user-agent flow in a new Winter ’27 org, it fails with an invalid_grant error. For better security, use the OAuth web-server flow or hybrid web-server flow with the Proof Key for Code Exchange (PKCE) extension instead.
products:
  - Cross Cloud
release: "264"
---
# OAuth User-Agent and Hybrid User-Agent Flows Are Blocked in New Orgs

To support the retirement of the OAuth user-agent and hybrid user-agent flows, Salesforce blocks these flows in new orgs. If you try to use the user-agent flow in a new Winter ’27 org, it fails with an `invalid_grant` error. For better security, use the OAuth web-server flow or hybrid web-server flow with the Proof Key for Code Exchange (PKCE) extension instead.

**Where:** Salesforce blocks these flows in new orgs that you create in Winter ’27, including production orgs, scratch orgs, and sandboxes. This change applies to all editions. Existing orgs that already use these flows continue to work until the retirement date. Also, if you refresh a sandbox from an existing production org that uses this flow, the flow works until the retirement date—the refreshed sandbox isn’t treated as a new org.

**Why:** Salesforce retires the user-agent and hybrid user-agent flows for existing integrations on February 20, 2027. Blocking these flows in new Winter ’27 orgs saves you from creating integrations that you have to update soon anyway. For more information about the retirement, see [OAuth User-Agent and Hybrid User-Agent Flows Retirement (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_oauth_useragent.htm&release=264.0.0&type=5 "Salesforce is retiring the OAuth user-agent flow and the OAuth hybrid user-agent flow. For better security, update your integrations to use the OAuth web-server flow or hybrid web-server flow with the Proof Key for Code Exchange (PKCE) extension. This update was first available in late Summer ’26 and is enforced on February 20, 2027.").

**How:** On the OAuth and OpenID Connect Settings page in Setup, the “Allow OAuth User-Agent Flows” setting is turned off in new Winter ’27 orgs and can't be turned on.

If a user tries to use either the user-agent flow or hybrid user-agent flow, Salesforce returns this error to your client app:

```
{
"error"="invalid_grant",
"error_description"="user-agent flow has been disabled by Salesforce"
}
```

In the Login History, the Status column for the failed attempt shows “User-Agent Flow Disabled.” You see this status only if the user was already authenticated when they tried to use the flow.

#### See Also

- [OAuth User-Agent and Hybrid User-Agent Flows Retirement (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_oauth_useragent.htm&release=264.0.0&type=5 "Salesforce is retiring the OAuth user-agent flow and the OAuth hybrid user-agent flow. For better security, update your integrations to use the OAuth web-server flow or hybrid web-server flow with the Proof Key for Code Exchange (PKCE) extension. This update was first available in late Summer ’26 and is enforced on February 20, 2027.")
- [_Salesforce Help_: OAuth 2.0 User-Agent Flow for Desktop or Mobile App Integration](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_user_agent_flow_ca.htm&language=en_US)
- [_Salesforce Help_: OAuth 2.0 Hybrid User-Agent Token Flow for Web Session Management](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_hybrid_app_token_flow_ca.htm&language=en_US)