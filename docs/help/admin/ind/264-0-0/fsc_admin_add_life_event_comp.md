---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9a65a0c74fe82042d03ff83124ebd859d7dbdc0c18d04f789d26ff4782b4236
title: Add the Events and Milestones Component to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_add_life_event_comp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_life_event_comp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb14e809d367b9b24f2cfaf56ab249ffa6c0d82a2c758dd14bedea1f6e5cb520
description: To make the list of events or milestones available on a record page, add the Life Events or Milestones related list to the corresponding page layout. Then, add the Events or Milestones component to a person account, contact, party relationship group, or business or household account record page.
products:
  - Manufacturing
release: "264"
---
# Add the Events and Milestones Component to a Record Page

To make the list of events or milestones available on a record page, add the Life Events or Milestones related list to the corresponding page layout. Then, add the Events or Milestones component to a person account, contact, party relationship group, or business or household account record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_events_milestones_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Events and Milestones. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d259e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259e68 ">To access the Events or Milestones component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259e68 ">
              <p style="margin-bottom:0;">Assign Events and Milestones Component</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-events_milestones-264-0-0-production-enus/52b2e90b-16ce-43e8-a8f0-d7cb9359110e/images/icon_note.png)

Note If you disabled Chatter, then to use the Events and Milestones component, give users access to Salesforce CRM Content by assigning feature licenses. To assign feature licenses to users automatically, from Setup, in the Quick Find box, enter Salesforce CRM Content, select **Salesforce CRM Content**, and then select **Autoassign feature licenses to existing and new users**.

The filter on the Events and Milestones component is designed to filter based on the starting date only, without considering an end date. For example, Previous 6 months includes any past events from 6 months ago as well as any future event dates.

When viewing a record page, users can filter the list by Event Type and Household Member. Click the settings icon on the component to select the specific event types and members to display.

1. Add the Business Milestones related list to the Account page layout. Add the Person Life Events related list to the Person Account and Contact page layouts.
    1. From Setup, open **Object Manager**.
    2. In the Quick Find box, enter Account, and then select **Account**.
    3. Click **Page Layouts**, and then select the relevant page layout.
    4. On the palette, select **Related Lists**.
    5. Drag **Business Milestones** from the palette to the Related Lists section on the page, and save your changes. If you’re prompted to overwrite the user’s related list customizations, click **Yes**.
    6. Similarly, add the Person Life Events related list to the relevant page layouts for the Person Account and Contact objects.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-events_milestones-264-0-0-production-enus/52b2e90b-16ce-43e8-a8f0-d7cb9359110e/images/icon_note.png)
        
        Note The Person Life Events related list is available only when person account is enabled in your org.
2. Add the Events and Milestones component to a person account, account, or contact record page.
    
    1. On the record page that you want to add the component to, from Setup, select **Edit Page**.
    2. Drag the Events and Milestones component to the page.
    3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-events_milestones-264-0-0-production-enus/52b2e90b-16ce-43e8-a8f0-d7cb9359110e/images/icon_note.png)
        
        Note Life events are visible by default on the party relationship group record page.
        
        To display the life events of a household on an account record page, select **Show household life events**.
    4. If you want to hide the default new action plan quick action, select **Hide new action plan quick action**.
    5. Save your changes.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-events_milestones-264-0-0-production-enus/52b2e90b-16ce-43e8-a8f0-d7cb9359110e/images/icon_important.png)
    
    Important Even if you have only Read-Only access to the parent entity of Business Milestone, you can update your business milestones if the default access level for Business Milestone is set as Controlled by Parent. Even if you have only Read-Only access to the parent entity of Person Life Event, you can update your person life events if the default access level for Person Life Event is set as Controlled by Parent.