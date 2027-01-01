---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6b27643bca8e823c612157fa42dc4a3c3c8b0df7f81e839bdf823b7faf621fa
title: Monitor Usage of the OAuth 2.0 Device Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_device_flow_subtype.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_device_flow_subtype.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27223ffebc2801e765fd7f3cf4026c55abe572db071dcd09f4dc1d775f93ab14
description: To monitor usage of the OAuth 2.0 device flow, use the new OAuth Device login subtype. This new login subtype helps you identify affected apps to prepare for upcoming restrictions to device flow usage. Previously, usage of the device flow was tracked under the OAuth Web Server login subtype.
products:
  - Cross Cloud
release: "262"
---
# Monitor Usage of the OAuth 2.0 Device Flow

To monitor usage of the OAuth 2.0 device flow, use the new OAuth Device login subtype. This new login subtype helps you identify affected apps to prepare for upcoming restrictions to device flow usage. Previously, usage of the device flow was tracked under the OAuth Web Server login subtype.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**When:** Available on a rolling basis starting August 17, 2026.

**Why:** Salesforce recently announced a release update to restrict the device flow to local external client apps with a localhost callback URL. Use the device flow login subtype to determine which apps you must update to prepare for this release update.

**How:** You can monitor usage from the Login History or the Session Management page. You can also use platform events.

#### See Also

- [Restrict the OAuth 2.0 Device Flow to Local External Client Apps (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_device_flow_restrictions.htm&release=262.0.0&type=5 "To secure the OAuth 2.0 device flow, Salesforce is restricting this flow to local external client apps with a localhost callback URL. To prepare for this change, review your usage of the device flow and update your connected apps and external client apps to meet the new criteria. For connected apps, you must migrate to external client apps to continue using the device flow.")
- [_Salesforce Help_: OAuth 2.0 Device Flow for IoT Integration](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_device_flow.htm&language=en_US)
- [_Salesforce Help_: Monitor Login History](https://help.salesforce.com/s/articleView?id=xcloud.users_login_history.htm&language=en_US)
- [_Salesforce Help_: View User Session Information on the Session Management Page](https://help.salesforce.com/s/articleView?id=xcloud.security_user_session_info.htm&language=en_US)