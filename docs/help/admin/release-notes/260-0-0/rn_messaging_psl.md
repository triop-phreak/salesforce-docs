---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa3d476a3ba4cc3ce33e8d48144de417ea1bed90979ba309e232f66abb7326c7
title: Replace your Messaging Permission Set License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_messaging_psl.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_psl.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a4745ab0a80d84f473f5450c0f0f86f2c935cf2bfa7b41b93957e46be360bdf
description: We’re replacing the Messaging User permission set license with a new one named Messaging Unlimited. To avoid interrupting feature access, if you upgrade your Messaging licensing model from Digital Engagement to Agentforce Contact Center Digital, assign the new permission set license to your Messaging users. If you’re still using Digital Engagement, no action is needed.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Replace your Messaging Permission Set License

We’re replacing the Messaging User permission set license with a new one named Messaging Unlimited. To avoid interrupting feature access, if you upgrade your Messaging licensing model from Digital Engagement to Agentforce Contact Center Digital, assign the new permission set license to your Messaging users. If you’re still using Digital Engagement, no action is needed.

**Where:** This change applies to all orgs with the Agentforce Contact Center Digital add-on. [View supported editions for Messaging](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US).

**When:** The Messaging Unlimited permission set license is available starting on February 23, 2026 with the release of Agentforce Contact Center.

**How:** After you acquire the Agentforce Contact Center Digital add-on, remove the “Send One-to-Many Messages” user permission from any Messaging permission sets. This permission is related to SMS broadcast messaging, a legacy feature, and can’t be used with the new permission set license.

Then, for each user that needs access to Messaging, un-assign the Messaging User permission set license and assign the new Messaging Unlimited permission set license. You can assign it individually from the Users page in Setup, or in bulk from the Company Information page.

#### See Also

- [_Salesforce Help:_ Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US)
- [_Salesforce Help:_ Give Users Access to Messaging](https://help.salesforce.com/s/articleView?id=service.messaging_permissions_parent.htm&type=5&language=en_US)
- [_Salesforce Help:_ Considerations for Upgrading to Credits-Based Messaging with Agentforce Contact Center Digital](https://help.salesforce.com/s/articleView?id=service.messaging_accd_considerations.htm&type=5&language=en_US)