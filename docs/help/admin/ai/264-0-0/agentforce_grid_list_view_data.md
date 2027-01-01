---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 004cf9959973b344d8ac4a27feb3412f5012022d337bca827430dc07940f42ec
title: Send List View Records to an Agentforce Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_grid_list_view_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_grid_list_view_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d6d3bfcdc2968685a2b3f948d3225ef5d1f63b3f267c57f99e9ab568915747
description: Send records from Salesforce list views directly into Grid worksheets so you can quickly run AI workflows, formulas, and actions on your data.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Send List View Records to an Agentforce Grid

Send records from Salesforce list views directly into Grid worksheets so you can quickly run AI workflows, formulas, and actions on your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d218626e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218626e80 ">To add list view data to a grid:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218626e80 ">Manage Agentforce Grids</td>

          </tr>
        </tbody>
      </table>

You can send data from these list views:

- Accounts
- Assets
- Campaigns
- Cases
- Contacts
- Contracts
- Events
- Knowledge
- Leads
- Opportunities
- Orders
- Price Books
- Products
- Quotes
- Tasks
- Work Orders

1. From the dropdown on the list view action bar, click **Analyze with Grid**.
2. Select a grid. You can either create a grid or select an existing one to add a new worksheet to it.
3. Modify the grid and worksheet names, if needed, and then enter the number of rows you want to include.
4. Click **Create**.