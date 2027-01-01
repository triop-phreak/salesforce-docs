---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fba6b5d6cd5a22d09d362d41958ddf03a55339dccdeb4432ea2f996608b61200
title: Delete a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_manage_dashboard_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_dashboard_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f094f90f9181cca10a6ef7b93a59893f31c4e29624aac72b218d49771fbb15e
description: Delete a dashboard, and all of its views, when you no longer need it.
products:
  - Data 360
release: "264"
---
# Delete a Dashboard

Delete a dashboard, and all of its views, when you no longer need it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14280e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14280e55 ">To delete a dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14280e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.").

Delete a dashboard when you no longer need it. Only an owner can delete a dashboard, and deletion is permanent. When you delete a dashboard, all of its views are deleted too.

1. In the Apromore Portal, open **Dashboards** to view your saved dashboards.
2. Select the dashboard to delete and click the **Delete** icon.
    
    To delete several dashboards at once, select the checkbox next to each dashboard, and then click the **Delete** icon at the top of the list.
    
    The **Confirm permanent deletion** window opens. Review your selection.
3. Click **Confirm**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_warning.png)
    
    Warning This action can't be undone. After you delete a dashboard, you can't restore it.

#### See Also

- [Manage a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_dashboard.htm&release=264.0.0&type=5 "After you build a dashboard, manage its data sources, share it with your team, and duplicate or delete a dashboard you no longer need.")