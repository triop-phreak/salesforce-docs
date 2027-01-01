---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c03d5730646ffb040a6b5082ae314766051212c2c07558d6c2516903877f1739
title: Customize the Account Page for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_account_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_account_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 581976eea01067739eb9cd7c07f2ff0acef040a1c5e1edc27efeff65e81cdf64
description: Customize the Account record page layout to get a snapshot of all key information that’s relevant to your automotive business. Add related lists to view party relationship groups, vehicles, visits, and more. View the life events of a person account or the business milestones of a business account with the Events and Milestones component. Visualize relationships among people and assets by presenting them on the ARC Relationship Graph component.
products:
  - Automotive
release: "264"
---
# Customize the Account Page for Automotive Cloud

Customize the Account record page layout to get a snapshot of all key information that’s relevant to your automotive business. Add related lists to view party relationship groups, vehicles, visits, and more. View the life events of a person account or the business milestones of a business account with the Events and Milestones component. Visualize relationships among people and assets by presenting them on the ARC Relationship Graph component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89546e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89546e66 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89546e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Search for and select **Account**.
3. Click **Page Layouts** and select a page layout.
4. Drag these related lists from the palette onto the Account Related Lists section on the page.
    - Party Relationship Groups
    - Associated Locations
    - Contacts
    - Engagement Interactions
    - Sales Agreements
    - Assets
    - Asset Account Participants
    - Vehicles
    - Visits
    - Service Appointments
5. Save your changes.
6. Open an Account record and click **Edit Page**.
7. Drag the **Related Lists** component onto the right sidebar area of the page. Or, add a **Related** tab in the main region and add the **Related Lists** component to that tab.
8. Drag the **Events and Milestones** component onto the main region.
    
    See [Display Events and Milestones for Accounts, Contacts, and Vehicles](https://help.salesforce.com/s/articleView?id=ind.auto_events_milestones_component.htm&type=5&language=en_US) to configure the component.
9. Drag the **ARC Relationship Graph** component onto the right sidebar.
10. In the properties panel, enter a label.
11. Select an active graph in the Graph Name field.
12. Save your changes.
13. To apply the changes, click **Activation**.
    
    ![Account page layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_page_layouts_account.png)