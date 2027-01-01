---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae079a9612f120284c9e0c52e38beef0860d4748baa3a44871a0026379227d57
title: Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27749ebe381c1ccce08dce19f70c0cc9e37d62c6291b57c7d6b66212ad9960bc
description: Select whether records shared with queue members are also shared with their superiors in the role hierarchy. Review the release update to address new sharing recalculation behavior. Salesforce is also changing how criteria-based sharing rules are recalculated so that organization-wide default updates process faster.
products:
  - Cross Cloud
release: "262"
---
# Sharing

Select whether records shared with queue members are also shared with their superiors in the role hierarchy. Review the release update to address new sharing recalculation behavior. Salesforce is also changing how criteria-based sharing rules are recalculated so that organization-wide default updates process faster.

- **[Choose Whether to Grant Access Using Role Hierarchies for Queues](https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_queues_hierarchies.htm&release=262.0.0&type=5)**  
    Use the new Grant Access Using Hierarchies setting to restrict record sharing to only specified queue members. Previously, records shared with a queue were always shared with the queue members’ superiors in the role hierarchy. This setting provides greater control over your users’ record access and prevents superiors from receiving unnecessary email notifications.
- **[Update Organization-Wide Defaults Quicker and More Reliably](https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_owd_parallel.htm&release=262.0.0&type=5)**  
    To process changes to organization-wide defaults faster, related criteria-based sharing rules are now recalculated in parallel rather than sequentially. This improvement is most noticeable if you have many sharing rules. You can monitor the progress of the recalculation on the Background Jobs page.
- **[Extend Access for Unified Employee License Users](https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_all_restricted_users_group.htm&release=262.0.0&type=5)**  
    Manage user sharing access with the All Restricted Employees group, which includes only users with the Unified Employee License. By using this group, you can quickly extend access for users with a Unified Employee License.
- **[Update Apex Code and Flows for Changed Sharing Recalculation Behavior (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_apex_recalc_ru.htm&release=262.0.0&type=5)**  
    To optimize performance after large-scale updates to groups or roles, Salesforce now performs some sharing recalculations asynchronously. If Apex code and flows require that share records be updated immediately, the code and flows can break when this release update is enforced. Update Apex classes, tests, triggers, and flows that update group membership or roles if they rely on synchronous sharing recalculation. This update was first available in Spring ’26.