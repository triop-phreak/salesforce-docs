---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 086fe35bede5b0253e924c94a0159299b5a825bd42718dd8ab28bb7be7240480
title: Set Up Run My Day
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_runmyday_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b80e03da6465bb4cd5f94e5de23bfedf96f2c4f66c7bd0eafa0183ae80fb8642
description: Assign permissions, install the required data kit, create a Run My Day definition, and add the Run My Day components to a Lightning home page.
products:
  - Financial Services
release: "264"
---
# Set Up Run My Day

Assign permissions, install the required data kit, create a Run My Day definition, and add the Run My Day components to a Lightning home page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48126e68">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48126e68 ">To use <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48126e68 ">
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>FSC Foundation</p>
              <p>OR</p>
              <p>FSC
                Sales</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48126e68 ">To view Run My Day:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48126e68 ">Einstein for Financial Services user permission</td>

          </tr>
        </tbody>
      </table>

1. Assign Run My Day permissions to advisors.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).
2. Grant advisors read access to these fields on the Record Alert object.
    
    - Priority
    - Priority Alert Definition
    - Execution Raw Details
    - Is Completed
    
    See [Set Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.admin_fls.htm&language=en_US).
3. Install the required components for your data model in order.
    
    The Run My Day setup page shows banners when required components are not installed.
    
    1. Install the FSC Agentic Advisor Data Kit from Data Kit Setup.
    2. Install the FSC Run My Day Data Kit from Data Kit Setup.
        
        After installation, schedule all customer intelligence jobs to run.
    3. Install the FSC Agentic Advisor Managed Package from GitHub.
4. Clone and activate each Run My Day flow.
    1. In Setup, find and select **Flows**.
    2. Clone each flow with the Run My Day prefix and activate it.
    3. For scheduled flows, update the schedule.
5. In Setup, find and select **Run My Day**.
6. Click **New Definition**.
7. Select **Create from Scratch** or select a template.
    
    You can also clone an existing definition from the list view.
8. Enter a label, API name, and description for the definition.
9. Click **Save & Next**.
10. Configure the definition by adding groups, insight cards, and actions.
    
    See [Configure Run My Day Insight Cards](https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_configure_insights.htm&release=264.0.0&type=5 "Add groups, insight cards, and actions to a Run My Day definition to control which prioritized alerts advisors see and what actions they can take.").
11. Activate the definition.
    
    Before you can activate, the definition must have at least one configured group. All referenced flows and prompt templates must be active.
12. Add the Run My Day and Run My Day Greeting components to a Lightning home page.
    
    You can assign separate definitions to different Lightning pages, so each role sees its own insight cards. For example, wealth advisors and relationship managers can see different insight cards based on their assigned page.
    
    See [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US).
    
    1. In Setup, find and select **Lightning App Builder**.
    2. Edit the home page where you want Run My Day to appear.
    3. Drag the **Run My Day** component onto the page.
        
        If a warning appears, read the message and click OK to continue.
    4. In the component properties, select an active definition from the **Select a definition** picklist.
    5. Drag the **Run My Day Greeting** component above the Run My Day component.
    6. Save the page and assign it to the appropriate user profiles.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)