---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e316d2f729355390c3b268f4c837d72b9555ec61ce3541d2ed04476756d15b24
title: Permissions and Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a435b8a871af25e2dea4b7f0139cc8f813c0d16a40f9278f4705bc3e631ad699
description: You can now choose whether to keep manual shares when you transfer a record’s ownership. Review the release updates that turn on profile filtering by default and address new sharing recalculation behavior.
products:
  - Cross Cloud
release: "264"
---
# Permissions and Sharing

You can now choose whether to keep manual shares when you transfer a record’s ownership. Review the release updates that turn on profile filtering by default and address new sharing recalculation behavior.

- **[Keep Manual Shares When Transferring Records](https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_retain_manual.htm&release=264.0.0&type=5)**  
    Previously, when a record owner changed, Salesforce deleted the manual shares on the record, which can cause users to lose record access. You can now choose whether to retain these manual shares when the record is transferred to a new owner. You control this behavior by using an org-level setting on the Sharing Settings page, which is disabled by default to preserve the prior behavior.
- **[See Where Roles Are Used in the Access Summary](https://help.salesforce.com/s/articleView?id=release-notes.rn_roles_access_summary.htm&release=264.0.0&type=5)**  
    Understand how a role is configured and used from the Role Access Summary page. View the role's key properties, active and inactive users, child roles, role hierarchy, sibling roles, members and assignments, and sharing rules. You can also see where the role is used to grant access in sharing rules, folders, public groups, queues, and list views. Previously, you had to navigate multiple Setup lists and detail pages to understand how a role was configured and used.
- **[Enable Profile Filtering (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_permissions_profile_filtering_enforced.htm&release=264.0.0&type=5)**  
    To improve the security of your Salesforce org, the Profile Filtering setting is enabled by default. Profile filtering prevents users from viewing profile names other than their own unless they’re assigned the View All Profiles permission. If a user’s role requires them to see all profile names, assign them the View All Profiles permission before this release update is enforced. This update was first available in Summer ’26 and is enforced in Winter ’27.
- **[Update Apex Code and Flows for Changed Sharing Recalculation Behavior (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_apex_recalc.htm&release=264.0.0&type=5)**  
    To optimize performance after large-scale updates to groups or roles, Salesforce now performs some sharing recalculations asynchronously. If Apex code and flows require that share records be updated immediately, the code and flows can break when this release update is enforced. Update Apex classes, tests, triggers, and flows that update group membership or roles if they rely on synchronous sharing recalculation. This update was first available in Spring ’26.