---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aa42c9b3c0e798740ec0229530a8009d5617313ad52ffd9a3ec2511c626d6b7
title: Share Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_manage_dashboard_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_dashboard_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 893d131ec034044db93d35c446fd304c9db2602f4ee06f339a64813410253131
description: Share dashboard(s) with other users or groups in your org, and control who can view, edit, or manage access to it.
products:
  - Data 360
release: "264"
---
# Share Dashboards

Share dashboard(s) with other users or groups in your org, and control who can view, edit, or manage access to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12151e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12151e55 ">To share dashboard(s):</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12151e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.").

You can share dashboard(s) with other users in your org.

1. From the Dashboards list, select the dashboards that you want to share.
2. On the toolbar, click **Share**, or right-click and select **Share**.
3. In the Share Dashboards window, review the users and groups with access.
    
    The window displays only users and groups whose access level is the same across all selected dashboards. If you select multiple dashboards, users and groups with access to only some of them don't appear in the list, but you can add them.
4. Configure access levels for the selected dashboards.
    
    - To add access: Search for a user or group and select an access level to add or update access across all selected dashboards.
    - To change access: Select a new access level for an existing user or group to apply the change to all selected dashboards.
    - To remove access: Click the Remove icon next to the user or group to revoke access from all selected dashboards.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note
    
    You can't remove or downgrade access for a user or group if they’re the only owner in the list. Each dashboard must retain at least one owner.

#### See Also

- [Manage Dashboard Views](https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_views.htm&release=264.0.0&type=5 "Organize a dashboard into multiple views, each a separate page of widgets, and share a view with others in the team.")
- [Create and Reuse Dashboard Templates](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard_template.htm&release=264.0.0&type=5 "Use a predefined template to get a one-click report on any dataset, or download a custom dashboard as a template to reuse it with other logs that have the same schema.")