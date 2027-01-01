---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 208e31e16167fda3d4a19aa84aaa3dbbc608171879ac20b3997429497d798a0d
title: Create a Lightning Record Page for Managed Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_add_lightning_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_add_lightning_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7a1a4726c6a6a2f0552a930dc395d14e8a14991ae8b2de8873fc965e28a5d47
description: Help users capture event-related information in one place by creating the Managed Event Lightning record page. Add tabs for the various Event Management components, such as expenses, logistics, and presentations.
products:
  - Life Sciences
release: "264"
---
# Create a Lightning Record Page for Managed Events

Help users capture event-related information in one place by creating the Managed Event Lightning record page. Add tabs for the various Event Management components, such as expenses, logistics, and presentations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d50963e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50963e68 ">To add a Lightning record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50963e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Life Sciences Cloud mobile app only shows the components that are supported for Life Sciences Cloud mobile. Unsupported components on the page, such as Approval Work Items and Orchestration Work Guide, appear only on desktop. If you add these components, for example on an event review tab, approvers must approve or reject requests on the desktop.

1. From the object management settings for Managed Events, select **Lightning Record Pages**.
2. To create the Managed Event record page, click **New**, and make the following changes.
    1. In the Create a new Lightning page window, select **Record Page**, and then click **Next**.
    2. Enter a label, such as Managed Event.
    3. For Object, select **Managed Event**, and click **Next**.
    4. Select Header and One Region as the page template.
    5. Click **Done**.
    6. Drag the Highlights Panel to the header region.
    7. Drag the Tabs component to the editable part of the page.
3. Add a tab for expenses.
    1. In the Properties pane, click **Add Tab**.
        
        The standard Details tab is added by default.
    2. Select the standard Details tab.
    3. In Tab Label, select the dropdown next to Details, scroll to the top of the list, and then select **Custom**.
    4. Enter a custom label, such as Expenses.
    5. In the builder, drag the Expense Management custom component onto the Expenses tab.
4. Similarly, add a tab for capturing event logistics information, and drag the Related List - Single component onto the tab.
5. In the Properties pane, make these changes.
    1. The default value for Parent Record is Use This Managed Event. Keep it as is.
    2. In Related List, select **Managed Event Resources**.
    3. The default value for Related List Type is Default. Keep it as is.
6. Create a tab for presentations, and drag the Managed Event Presentations custom component onto the tab.
7. Create a tab for event attendees, and add related lists for each participant type. See the [Participant Recruitment Setup](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_recruitment_setup.htm&release=264.0.0&type=5 "Plan and prepare for the recruitment process of event participants. Find out more about how participant search works for each attendee type. Configure related lists for attendees, experts, colleagues, write-ins, and non-profiled attendees.") section for more information on related list setup for attendees, experts, colleagues, write-ins, and non-profiled participants.
8. Add the Compliance Statement component on the Managed Event record page.
    1. In the builder, drag the Field Events: Compliance Statements Lightning App Builder component onto an editable part of the page.
    2. In Properties, for Compliance Statement Auto-Save Limit, enter a value, such as 5.
        
        This setting determines the number of compliance statements that can be automatically saved in bulk.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note If the number of compliance statements for a managed event is more than the auto-save limit, the Accept button appears and you can capture acceptance in bulk. If the number of compliance statements for a managed event is less than the auto-save limit, the Accept button doesn’t appear and you can capture acceptance individually. If the auto-save limit isn’t configured, the Accept button appears by default.
9. Add the Life Sciences Event Workflow component onto the Managed Event record page.
    
    Adding the component alone doesn't create or activate a workflow. Make sure you [create a workflow configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.") and define its stages, conditions and actions.
10. Save your changes.
11. Click **Activation**.
12. Click **Assign as Org Default**, and select **Desktop and Phone**.
13. Click **Next** and save your changes.

#### See Also

- [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US)