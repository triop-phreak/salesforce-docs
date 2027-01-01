---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b37443b9568011072118998ea87ede08f96a8cc10475c17d76423dbde0c0ff0
title: See Where Roles Are Used in the Access Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_roles_access_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_roles_access_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a16b10c256279869210c9686d1e48ec14f1ac68230e7b13c0607d9721a57604b
description: Understand how a role is configured and used from the Role Access Summary page. View the role's key properties, active and inactive users, child roles, role hierarchy, sibling roles, members and assignments, and sharing rules. You can also see where the role is used to grant access in sharing rules, folders, public groups, queues, and list views. Previously, you had to navigate multiple Setup lists and detail pages to understand how a role was configured and used.
products:
  - Cross Cloud
release: "264"
---
# See Where Roles Are Used in the Access Summary

Understand how a role is configured and used from the Role Access Summary page. View the role's key properties, active and inactive users, child roles, role hierarchy, sibling roles, members and assignments, and sharing rules. You can also see where the role is used to grant access in sharing rules, folders, public groups, queues, and list views. Previously, you had to navigate multiple Setup lists and detail pages to understand how a role was configured and used.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available on a staggered release in Salesforce orgs upgraded to 264.12 starting in November 2026. Go to trust.salesforce.com for exact dates.

**How:** From Setup, in the Quick Find box, enter Roles. Select an existing role and then click **View Summary**. In the Roles & Users section, view the roles and users directly associated with a role, including its hierarchy and any roles or users linked through reporting lines, permissions, or shared access. In the Role Access Summary section, click the **Object Name** dropdown and then select All Objects in the owner-based sharing rules, criteria-based sharing rules, and list views tabs, and then select the corresponding Setup page.