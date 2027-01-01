---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d16926c5957019c39715b5cca90e8100b781145c7b3dd42cb7d18854e0bdc960
title: Add Cadence Actions to Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_configure_page_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_configure_page_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14639d73ae24ddedd3be231e669cb6ba3bf686c72e48e5c040686bd694d95985
description: If your org has customized Salesforce Mobile and Lightning Experience Actions for lead, contact, or person account records, add cadence actions to those objects’ page layouts. Add the actions from the Object Manager.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add Cadence Actions to Page Layouts

If your org has customized Salesforce Mobile and Lightning Experience Actions for lead, contact, or person account records, add cadence actions to those objects’ page layouts. Add the actions from the Object Manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99529e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99529e83 ">To set up Sales Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99529e83 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter **Object Manager** in the Quick Find box, and then select **Object Manager**.
2. Click the object that you want to modify. For Sales Engagement, make sure that you update Lead, Contact, Person Account, and Opportunity.
3. Select **Page Layouts**, and then click the relevant page layout.
4. From the palette on the upper portion of the screen, click **Mobile & Lightning Actions**.
5. Drag these actions to the Salesforce Mobile and Lightning Actions section of the page layout.
    
    - **Add to Cadence**
    - **Remove from Cadence**
    - **Change Target Assignee**
    - **Adjust Step Timing**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note On the opportunity page layout, you can only use the Add to Sales Cadence action. Cadence actions aren't supported in the Salesforce mobile app.
6. Save your changes.
7. Repeat the process for other relevant objects. For Sales Engagement, make sure that you update Lead, Contact, and Person Account.