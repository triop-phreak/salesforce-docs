---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e44f45b3c0081f629d69cd699ce89315d2274f18036fe181a41a2555b87b7816
title: Add Campaign Members with Manage Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_members_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_members_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79d1d76af963350008963a44099215f204edc3701ba83dd44247943e665501cd
description: Learn how to add campaign members from the Manage Members page.
products:
  - Sales Cloud
release: "264"
---
# Add Campaign Members with Manage Members

Learn how to add campaign members from the Manage Members page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42457e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42457e75 ">To add campaign members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42457e75 ">
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p>Edit on leads and contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42457e75 ">To remove campaign members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42457e75 ">
              <p>Read on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on leads or contacts</p>
            </td>

          </tr>
        </tbody>
      </table>

You can add leads and contacts as members of a campaign from the Manage Members page. To add contacts to a campaign, the Add to Campaign checkbox must be enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Before using the Manage Members page, verify that you’re using a supported browser.

1. On a campaign detail page or the Campaign Members related list, click **Manage Members** and select **Add Members - Search**.
2. On the Add Members subtab, select the Leads or Contacts option to add leads or contacts, respectively.
3. Search for leads or contacts:
    
    - You can specify search filters and click **Go!**
    - Alternatively, you can select an existing view, such as all open leads, from the Use Existing View dropdown list. Your results show automatically. If you select an existing view, you can modify its criteria by adding or changing filters, and clicking **Go!**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
        
        Note You can’t modify filter criteria if you selected a view that uses advanced options or that uses more than five filters. Filter criteria are reflected in your search results for these views, though not all filter criteria appears
4. Select the checkboxes next to the records that you want to add. To select all records on the current page, select the checkbox in the header row.
5. Select a status from the **Add with Status** dropdown list.

A confirmation message appears and you see the members that you added on the Existing Members subtab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note If you’re unable to add contacts, turn on the Add to Campaign checkbox. From the object management settings for contacts, go to Search Layouts. Then, edit the Contacts list view, select **Add to Campaign**, and save your changes.

The latest Manage Members page isn’t available in accessibility mode. In accessibility mode, you can still [add contacts or leads to a campaign](https://help.salesforce.com/s/articleView?id=sales.campaigns_addwizard.htm&release=264.0.0&type=5 "Quickly add lots of contacts, leads, and person accounts as members to your campaigns at one time."), [update campaign members](https://help.salesforce.com/s/articleView?id=sales.campaign_update_wizard.htm&release=264.0.0&type=5 "To add or update many campaign members at one time, open the Data Import Wizard from the campaign detail page."), and [remove campaign members](https://help.salesforce.com/s/articleView?id=sales.campaigns_deletewizard.htm&release=264.0.0&type=5 "Save time by removing lots of campaign members from campaigns at a time while in accessibility mode.") using the campaign member wizards.