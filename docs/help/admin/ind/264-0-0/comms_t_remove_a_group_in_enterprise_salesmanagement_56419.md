---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e83d527d15403711e5a95d8849197c23af23e57b8606c889d25db78f0c2b82b
title: Remove a Group in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_remove_a_group_in_enterprise_salesmanagement_56419.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_remove_a_group_in_enterprise_salesmanagement_56419.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5950b1f5e6476c6e248113210c7aa646457cfe761368fc8572045c87178bd33
description: Sometimes, you no longer need a particular grouping. In this case, you want to remove a group and have the group members remain ungrouped in your view of custom groups. Or you moved group members from one group to another, resulting in an empty group. In either case, you can remove the group.
products:
  - Communications
release: "264"
---
# Remove a Group in Enterprise Sales Management (Managed Package)

Sometimes, you no longer need a particular grouping. In this case, you want to remove a group and have the group members remain ungrouped in your view of custom groups. Or you moved group members from one group to another, resulting in an empty group. In either case, you can remove the group.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

You can't remove a default group. You can remove only custom groups.

Perform similar steps to remove groups of locations.

1. On the enterprise quote page or enterprise order page, go to the Subscriber tab.
2. In **Group by**, select the group that you want to remove.
3. If the group has one or more members, select the group and click **Remove Group**.
    
    The group is deleted and the **Custom Group** view is loaded. You can verify that the group members from the deleted group have been moved to the No Group list.
4. If the group has no members, a message is displayed with a link. Click the link to remove the group.
    
    The group is deleted and the **Custom Group** view is loaded.

- The selected custom group is deleted and the group members, if any, are moved to the No Group list.