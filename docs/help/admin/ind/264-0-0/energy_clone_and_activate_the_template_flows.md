---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 059c3942abd93f827eca824f5d15f34ca4793c21ca8a82645bc2a0e0e6384f00
title: Clone and Activate the Template Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_clone_and_activate_the_template_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_clone_and_activate_the_template_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97c6aca638304f3d494577e5464d97ef4b12d045238c0f84eeb80f59b8912f24
description: Make the emergency callout flows available to dispatchers by cloning and activating the provided templates.
products:
  - Energy and Utilities
release: "264"
---
# Clone and Activate the Template Flows

Make the emergency callout flows available to dispatchers by cloning and activating the provided templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9614e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9614e72 ">To configure flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9614e72 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Open the **Check Workforce Availability** flow template.
3. Click **Save As** to create a flow record.
4. Enter the flow details.
5. Add the Apex action.
6. Save and activate your flow.
7. Repeat these steps for these flow templates.
    
    - Generate Emergency Callout Roster
    - Rank Emergency Call Out Resources