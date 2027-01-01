---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cca68990a3800cd1f1a03037f2312796878433bb90187a40a74398a4776c89f
title: Edit Multiple Campaign Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_members_editing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_members_editing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d67d02f22b49cce8f5fadbc863a4d2ee0a58c4a9b6004209c458ce9693c681cf
description: Follow these steps to update the campaign member status, edit campaign member details, and remove campaign members from the Manage Members page.
products:
  - Sales Cloud
release: "264"
---
# Edit Multiple Campaign Members

Follow these steps to update the campaign member status, edit campaign member details, and remove campaign members from the Manage Members page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67469e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67469e75 ">To view the Existing Members tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67469e75 ">
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p>Read on leads or contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67469e75 ">To update and remove campaign members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67469e75 ">
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p>Edit on leads and contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Before using the Manage Members page, verify that you’re using a supported browser.

1. On a campaign detail page or the Campaign Members related list, click **Manage Members** and select **Add Members - Search**.
2. On the Existing Members subtab, optionally enter filter criteria to find existing members and click **Go!**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note For campaigns with campaign members created from both leads and contacts, you must have “Read” permission on leads and contacts to see all members. If you only have “Read” on leads, you see only campaign members created from leads. If you only have “Read” on contacts, you only see campaign members created from contacts.
3. Select the checkboxes next to the records that you want to edit. To select all records on the current page, select the checkbox in the header row.
4. Optionally perform these actions.
    - To change the campaign member status, select a status from the **Update Status** dropdown list.
    - To remove a member from a campaign, click **Remove**.
    - To edit the details of a campaign member, click **Edit**.
    - To [view, edit, delete, clone, a campaign member](https://help.salesforce.com/s/articleView?id=sales.campaigns_members_detail.htm&release=264.0.0&type=5 "From the campaign member detail page, you can edit, delete, or clone a campaign member record. Additionally, if the campaign member is based on a lead, you can convert the lead; if the campaign member is based on a contact, you can create an opportunity."), click the campaign member's name in the Name column.

The latest Manage Members page isn’t available in accessibility mode. In accessibility mode, you can still [add contacts or leads to a campaign](https://help.salesforce.com/s/articleView?id=sales.campaigns_addwizard.htm&release=264.0.0&type=5 "Quickly add lots of contacts, leads, and person accounts as members to your campaigns at one time."), [update campaign members](https://help.salesforce.com/s/articleView?id=sales.campaign_update_wizard.htm&release=264.0.0&type=5 "To add or update many campaign members at one time, open the Data Import Wizard from the campaign detail page."), and [remove campaign members](https://help.salesforce.com/s/articleView?id=sales.campaigns_deletewizard.htm&release=264.0.0&type=5 "Save time by removing lots of campaign members from campaigns at a time while in accessibility mode.") using the campaign member wizards.

To update large numbers of campaign members, you can use the Data Loader application to export and then reimport campaign member data. Before uploading a CSV file with Data Loader, be sure to sort the file by Campaign ID. If you have problems reimporting your data, try splitting up the CSV file into a few smaller files and uploading them separately.