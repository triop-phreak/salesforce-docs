---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fa59b84b48b7e3320875326091b317005afc0f6549098ec3ebceea1037ce28d
title: Security Enhancements May Require API Reauthentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_enhancements_require_api_reauthentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_enhancements_require_api_reauthentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b72c146097ffde5eac80fae3ab4eae64a27253984a1e6496fc82d0734b125fc
description: Because the security of your data is our number-one priority, Salesforce is further enhancing the security of our APIs. If Salesforce detects suspicious API data-access behavior, we trigger automated actions in order to protect the account. In most cases, these actions include terminating user sessions and notifying the org admins via email. In more critical instances, when we detect extremely unusual behavior, these actions include freezing the user, revoking all access granted to them, and notifying the org admins via email. To resume after session termination, the user must log back in. To unfreeze a user, contact your Salesforce admin.
products:
  - Cross Cloud
release: "264"
---
# Security Enhancements May Require API Reauthentication

Because the security of your data is our number-one priority, Salesforce is further enhancing the security of our APIs. If Salesforce detects suspicious API data-access behavior, we trigger automated actions in order to protect the account. In most cases, these actions include terminating user sessions and notifying the org admins via email. In more critical instances, when we detect extremely unusual behavior, these actions include freezing the user, revoking all access granted to them, and notifying the org admins via email. To resume after session termination, the user must log back in. To unfreeze a user, contact your Salesforce admin.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in Enterprise, Performance, Unlimited, and Developer editions.

**How:** If the Salesforce admin recognizes the API activity or user that's listed in the automated email, no further action may be necessary. If you don't recognize it, report the activity to your internal security team. To investigate further, [review logs for evidence of unauthorized activity](https://help.salesforce.com/s/articleView?id=005229030&type=1&language=en_US).

If you have the Salesforce Shield product bundle or Event Monitoring, you have an extra level of visibility into the state of your API activity. Review information about the applicable real-time Event Monitoring objects: [ApiAnomalyEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-apianomalyevent.html), which tracks API requests, [ApiAnomalyEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-apianomalyeventstore.html), which stores event data captured by ApiAnomalyEvent, and [ApiAnomalyEventStore Policies](https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_apianomalyeventstore.htm&type=5&language=en_US). API Anomaly Events are surfaced via the Threat Detection feature within the Event Monitoring product.

Learn how to [protect your org from social engineering attacks](https://www.salesforce.com/blog/protect-against-social-engineering/) and learn about [MFA guidance](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).

#### See Also

- [_Salesforce Help:_ Freeze or Unfreeze User Accounts](https://help.salesforce.com/s/articleView?id=platform.users_freeze.htm&language=en_US)