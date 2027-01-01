---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a41b4ac3f46dcae52639a9061d253f305e5b09608c235afecc67b27b593d96
title: OAuth User-Agent and Hybrid User-Agent Flows Retirement (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_oauth_useragent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_oauth_useragent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c134aa5277d0f26e2efbdba54f962520d24ef4dfee0e6ffe4f0031c56638ec53
description: Salesforce is retiring the OAuth user-agent flow and the OAuth hybrid user-agent flow. For better security, update your integrations to use the OAuth web-server flow or hybrid web-server flow with the Proof Key for Code Exchange (PKCE) extension. This update was first available in late Summer ’26 and is enforced on February 20, 2027.
products:
  - Cross Cloud
release: "264"
---
# OAuth User-Agent and Hybrid User-Agent Flows Retirement (Release Update)

Salesforce is retiring the OAuth user-agent flow and the OAuth hybrid user-agent flow. For better security, update your integrations to use the OAuth web-server flow or hybrid web-server flow with the Proof Key for Code Exchange (PKCE) extension. This update was first available in late Summer ’26 and is enforced on February 20, 2027.

**Where:** This change applies to Lighting Experience and Salesforce Classic in all editions.

**When:** Salesforce enforces this update on February 20, 2027.

**Why:** This update improves security and better protects your Salesforce data. The user-agent and hybrid user-agent flows are insecure because they directly expose access tokens to the browser. By migrating to more secure flows, you can keep access tokens safe.

**How:** Integrations that use these insecure flows will no longer work when the retirement takes effect. As an app developer, update your integrations to use more secure flows. For apps that you didn’t develop, such as apps installed from managed packages, contact the app developer.

To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For OAuth User-Agent and Hybrid User-Agent Flows Retirement, follow the testing and activation steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note As part of this change, Salesforce blocks these flows in new orgs that are created in Winter ’27. See [OAuth User-Agent and Hybrid User-Agent Flows Are Blocked in New Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_user_agent_flow_blocked.htm&release=264.0.0&type=5 "To support the retirement of the OAuth user-agent and hybrid user-agent flows, Salesforce blocks these flows in new orgs. If you try to use the user-agent flow in a new Winter ’27 org, it fails with an invalid_grant error. For better security, use the OAuth web-server flow or hybrid web-server flow with the Proof Key for Code Exchange (PKCE) extension instead.").

#### See Also

- [Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_ru.htm&release=264.0.0&type=5 "Salesforce periodically provides release updates that improve the performance, logic, security, and usability of our products. The Release Updates page provides a list of updates that can be necessary for your organization to enable. Some release updates affect existing customizations.")