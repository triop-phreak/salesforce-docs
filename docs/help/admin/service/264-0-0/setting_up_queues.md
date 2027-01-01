---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d123fd0d35728bed22686a3853dffa26e63372e90a28d21b5b43831de0270973
title: Create Queues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/setting_up_queues.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db79a359a51613b7e97b07683eb5cf4a1af30d378aea1be727331793d12405bd
description: Prioritize and assign records to teams that share workloads. There’s no limit to the number of queues you can create, and you can choose when queue members receive email notifications.
products:
  - Service Cloud
release: "264"
---
# Create Queues

Prioritize and assign records to teams that share workloads. There’s no limit to the number of queues you can create, and you can choose when queue members receive email notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d112250e59">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112250e59 ">To create or change queues:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112250e59 ">
                <p>Customize Application </p>
                <p>AND</p>
                <p style="margin-bottom:0;">Manage Public List Views</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112250e59 ">To change queues created by other users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112250e59 ">
                <p>Customize Application </p>
                <p>AND</p>
                <p style="margin-bottom:0;">Manage Public List Views and Manage
                  Users</p>
              </td>

            </tr>
          </tbody>
        </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Create a queue named ‘Tier 2 Support.’” For more information, see [User Access Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_access.htm&language=en_US).

1. From Setup, enter Queues in the Quick Find box, then select **Queues**.
2. Click **New**.
3. Enter a label and queue name. The label is the name of the list view that users work from.
4. Add the relevant description in the Queue Description field.
5. Choose whom to notify when new records are added to the queue.
6. To allow automatic access to records using your role hierarchies, select **Grant Access Using Hierarchies**. When selected, any records shared with users in this queue are also shared with users higher in the hierarchy.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note If you disable the Grant Access Using Hierarchies setting for an object on the Sharing Settings page, records of this object aren’t shared with users higher in the hierarchy, even if you enable Grant Access Using Hierarchies for the queue. However, Salesforce admins and users with the View All Records and Modify All Records object permissions and the View All Data and Modify All Data system permissions can still access records they don’t own, regardless of the value of Grant Access Using Hierarchies in Sharing Settings or on the queue.
7. If your org uses divisions, select the queue’s default division. Cases inherit the division of the contact that they’re related to. If a case doesn’t have a contact, it’s assigned to the default global division.
8. Add objects to include in the queue.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip When Omni-Channel routes work through a queue that supports multiple object types, like cases and messaging sessions, routing priority issues can occur. Specifically, one object type (like cases) prevents others (like messaging sessions) from being routed. If your queue has multiple objects, ensure that the reps working that queue are online for all channels supported by the queue. If a rep is available for only one channel, work may not be pushed to them, even if it corresponds to the channel for which they are online.
9. Add queue members. Members can be individuals, roles, public groups, territories, connections, or partner users.
10. Save the queue.
11. If you want, set up assignment rules for your lead or case queues so that records that meet certain criteria are automatically added to a queue.

To view the queues that a user is a member of, from Setup, in the Quick Find box, enter Users, then select **Users** and select the user. In the user’s Queue Membership related list, you can create a queue or click a queue name to view its details.

## Guidelines for Adding Queue Members

Keep these considerations in mind when adding queue members.

- Depending on your sharing settings, only queue members and users above them in the role hierarchy can take ownership of records in the queue.
- You can control the default value of the Grant Access Using Hierarchies setting using the org-level setting “Grant access using hierarchies by default in new queues” on the Sharing Settings page. For more information, [see this Help topic](https://help.salesforce.com/s/articleView?id=platform.security_sharing_queue_hierarchy.htm&language=en_US).
- To manage members of a queue that’s mapped to a contact center for voice calls, Messaging sessions, or both, don't use the Queues page. Instead, use the Contact Center details page. For more information, see [Manage Contact Center Queues in Salesforce and Your Contact Center](https://help.salesforce.com/s/articleView?id=service.service_omni_queues_manage.htm&type=5&language=en_US) or [Manage External Routing Queues for a Partner Contact Center](https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_partner_routing.htm&type=5&language=en_US).
- If you add a role and its subordinates to a queue, all users with that role and their subordinates are added as queue members. If the Grant Access Using Hierarchies setting is selected, anyone above that role is also added as managers of the queue members.
- If you use queues for tasks, keep in mind that emails, notifications, and reminders are sent about task assignments only after the task is reassigned from a tasks queue to a specific user.
- Work can be routed to queue members only, not their managers.
- Guest users can’t be queue members.
- In Salesforce orgs created before February 8, 2024, records that were previously accessible to Roles and Subordinates become available to Roles, Internal and Portal Subordinates when you enable digital experiences. Review queues that contain Roles, Internal and Portal Subordinates members, and replace them with Role and Internal Subordinates as required.