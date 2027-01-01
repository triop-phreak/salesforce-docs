---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60fc92e6b916feb1748844f93a2a5d72c5f6f60dcb5b7104e3c6e5e544b509c3
title: Select User Permissions and Assign Users to Event Monitoring Analytics App Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_event_monitor_create_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_event_monitor_create_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4db882707b2c93080f382d202c2745d75e24a4f6738b2794062909f34ade8927
description: Give your users access to Event Monitoring Analytics features by assigning one or more permission sets based on the capabilities they need.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Select User Permissions and Assign Users to Event Monitoring Analytics App Permission Sets

Give your users access to Event Monitoring Analytics features by assigning one or more permission sets based on the capabilities they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160470e25">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160470e25 ">To create permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160470e25 ">Manage Profiles and Permission Sets</td>
          </tr>
        </tbody>
      </table>

After enabling CRM Analytics and Event Monitoring Integration with CRM Analytics, identify users who will access the Event Monitoring Analytics app and assign them to a permission set. You can create any permission set you must meet the needs of your users. For convenience, two standard permission sets are provided.

| Standard Permission Sets | For |
| --- | --- |
| Event Monitoring Analytics Apps Admin | Users who create and customize Event Monitoring Analytics apps and data flows |
| Event Monitoring Analytics Apps User | Users who view Event Monitoring Analytics apps |

Let’s begin selecting the user permissions in the Event Monitoring Analytics Apps Admin standard permission set.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Select the Event Monitoring Analytics Apps Admin permission set.
3. Select the feature permissions to enable for your permission set. Use Find Settings to search for them quickly. Select **Use CRM Analytics Templated Apps**, **Access Event Monitoring Analytics Templates and Apps**, **Manage CRM Analytics Templated Apps**, and **Edit CRM Analytics Dataflows**. Make sure to select all four permissions.
4. Click Save. You can now assign the permission set to users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
5. Repeat the steps for the Event Monitoring Analytics Apps User standard permission set. However, for this permission set, select only the **Use CRM Analytics Templated Apps** user permission, because your end users need only view access. If they need more access, you can create your own permission set by cloning and customizing the standard permission set.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)

Warning

Assign the Event Monitoring Analytics Apps Admin permission set carefully, because it lets users create, edit, and delete the app. Assign it only to users who administer or manage the app.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)