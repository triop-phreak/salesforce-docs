---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d06b98831f5af279ba9e0c308592a4878f61030efb2574e957a9f44f587aea05
title: Show Events and Milestones for Relevant Automotive Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_events_milestones_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_events_milestones_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9aa8bf489908eaed0b237d7ec7b5a6af13a0277471f63a5005ad8a55c54b251
description: Add the Events and Milestones component to the Account, Contact, or Vehicle record page layouts to surface information about key moments in the lifecycle of these records. You can hide life event and milestone types that you don’t want the dealer executives or sales executives to see. For example, if you add the Events and Milestones component to the Vehicle record page layout that you customized for a Dealer Sales Executive, you can hide milestone types related to repair and maintenance, such as General Service, Car Damage, or Body Repair.
products:
  - Automotive
release: "264"
---
# Show Events and Milestones for Relevant Automotive Records

Add the Events and Milestones component to the Account, Contact, or Vehicle record page layouts to surface information about key moments in the lifecycle of these records. You can hide life event and milestone types that you don’t want the dealer executives or sales executives to see. For example, if you add the Events and Milestones component to the Vehicle record page layout that you customized for a Dealer Sales Executive, you can hide milestone types related to repair and maintenance, such as General Service, Car Damage, or Body Repair.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111463e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111463e63 ">To customize Person Life Events, Business Milestones, and Asset Milestones:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111463e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On an Account, Contact, or Vehicle record page, from Setup, select **Edit Page**.
    
    The component is already added to a Financial Account record page in the Finance Console for Automotive.
2. Drag the **Events and Milestones** component to a section on the page.
3. Select the Events and Milestones component by clicking the component.
4. In the Properties pane, depending on the record page that you are on—person account, business account, contact, or vehicle—click **Select** under Hide Event Types or Hide Milestone Types.
5. Select the event types or milestone types that you want to hide, and then click **OK**.
    
    When you hide an event or milestone type, the type doesn’t appear on the component until you add an event or milestone of that type.
6. Save your changes, and then activate the page layout.
7. Assign the component as org default, and then click **Next**.
8. Review the assignments, and then save your changes.