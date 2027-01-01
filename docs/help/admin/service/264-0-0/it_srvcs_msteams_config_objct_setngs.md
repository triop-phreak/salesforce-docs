---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce7887c95ef02b3db93adaf26883c1d953414079d9409a31012df8e6ba5b30f9
title: Customize the MS Teams Apps for Employees and IT Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_msteams_config_objct_setngs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_msteams_config_objct_setngs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d92e4796cf3c45ac052e33ba70168cf0be1ed8a07ca1dea35cea179ef528653
description: Configure custom list views for Microsoft Teams apps to match your organization's support workflows. Choose objects, and then select and reorder the columns that appear for each persona, such as employees and IT teams in Microsoft Teams apps.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Customize the MS Teams Apps for Employees and IT Teams

Configure custom list views for Microsoft Teams apps to match your organization's support workflows. Choose objects, and then select and reorder the columns that appear for each persona, such as employees and IT teams in Microsoft Teams apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10154e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10154e71 ">To set up Microsoft Teams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10154e71 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

## Configure Custom Tabs for Salesforce IT Service App in Microsoft Teams

Add custom tabs, choose choose columns for list views, and edit or remove tabs and columns to determine what employees see in the Salesforce IT Service app for Microsoft Teams.

IT Service provides tabs for all custom objects and these standard objects: Incident, Case, Service Request, Knowledge, Approval Work Item, Employee Enablement, and My Assets.

1. From Setup, in the Quick Find box, enter MS Teams Configuration, and then select **MS Teams Configuration**.
    
    The IT Service App Settings page lists the custom tabs that are already configured for the app.
2. To add a custom tab, click **Add Custom Tab**.
3. From the Object dropdown, select the object that you want to add a tab for, such as Incident, Case, Service Request, Problem, Change Request, or Knowledge.
4. For Custom Tab Name, enter the name to display for the tab, and then click **Next**.
5. On the Select Columns page, move the fields that you want to display from Available Columns to Selected Columns.
    
    - - To add a field, select it in Available Columns, and click the right arrow to move it to Selected Columns.
        - To change the column order, select a field in Selected Columns, and click the up and down arrows.
6. Save your changes.
7. To edit an existing custom tab's name or object, click the dropdown arrow next to the tab, and select **Edit**. Update the object or custom tab name, and then click **Next** to update the tab's columns.
8. To remove a single column from a custom tab, expand the tab, and click **Remove** next to the column name. In the confirmation window, click **Delete**.
9. To delete an entire custom tab, click the dropdown arrow next to the tab, and select **Delete**. In the confirmation window, click **Delete**.

## Configure Custom List View for Salesforce IT Desk App in Microsoft Teams

Create, clone, customize, sort, and delete list views to help your IT Teams find and organize the IT tickets that matter most. Build a list view from scratch or clone an existing one to reuse its settings. Choose which fields display as columns, sort those columns, and filter the view to show a specific slice of IT tickets, such as open incidents or incidents assigned to you. Delete list views you no longer need.

IT Desk supports all custom objects and these standard objects: Incident, Case, Service Request, Problem, Change Request, Release, Knowledge, Entitlement, Approval Work Item, Account, Contact, and Employee.

For more information about the IT Service Desk console, see [Agentic IT Service Desk](https://help.salesforce.com/s/articleView?id=service.it_srvcs_console_parent.htm&type=5&language=en_US). To create a custom list view, see [Create a Custom List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&type=5&language=en_US).