---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45a6ccd608dcb710f001da89e59818a51fa0f0a73384e9df5f00ae14b948abaa
title: Customize the Opportunity Page for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_customize_opp_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_customize_opp_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9829169284c569c050f09c193dd034fcc7f12c816a7d46dffc66fc36a7699056
description: When a lead gets converted into an opportunity, the underlying records for Lead Line Item and Lead Preferred Seller also get converted. Add the Products and Preferred Sellers related lists to the Opportunity record page layout to display the information to your users.
products:
  - Automotive
release: "264"
---
# Customize the Opportunity Page for Automotive Cloud

When a lead gets converted into an opportunity, the underlying records for Lead Line Item and Lead Preferred Seller also get converted. Add the Products and Preferred Sellers related lists to the Opportunity record page layout to display the information to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97364e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97364e66 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97364e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Search for and select **Opportunity**.
3. Click **Page Layouts**, and select a page layout.
4. Drag and drop the **Products**, **Preferred Sellers**, and **Service Appointments** related lists from the palette to the Opportunity Related Lists section on the page.
5. Drag the **Schedule Test Drive** button from the palette onto the Standard Buttons section of the page.
6. Remove the **Schedule Appointment** quick action from the page.Drag the **Related Lists** component onto the right sidebar area on the page. Or, add a **Related** tab in the main region, and add the **Related Lists** component to that tab.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_important.png)
    
    Important This quick action automatically gets added to the page layout when you enable Salesforce Scheduler but launching this action would allow you to only use the default flow for appointment scheduling. To use the predefined test drive appointment flow unique to Automotive Cloud, remove this action and add the Schedule Test Drive button to the page.
7. Save your changes.
8. Open an Opportunity record, and click **Edit Page**.
9. Drag and drop the **Related Lists** component to the right sidebar area of the page. Or, add a **Related** tab in the main region, and add the **Related Lists** component to that tab.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_tip.png)
    
    Tip It’s easier for sales personnel and dealer reps to view information when you add the related lists to the right sidebar, because the related lists appear as cards showing key details of records.
10. Drag the **Interest Tags** component to an area of the page, preferably to the right sidebar.
11. Select the following.
    - Enter a title.
    - To let users search for interest tags, select **Show Search**.
    - Enter the maximum number of tag categories to display in the component. Users can expand the list to see more.
    - Enter the maximum number of interest tags to display in the component. Users can expand the list to see more.
12. Save your changes.
13. To apply the changes, click **Activation**.
    
    ![Opportunity page layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_page_layouts_opportunity.png)