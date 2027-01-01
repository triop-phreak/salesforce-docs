---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 045a536e1e7e370e765e5b03ed80bbc9694736af16af2c6514b23588083a7a3e
title: Displaying and Editing a Campaign Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_members_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_members_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d46d594e9d9ec01d4f2a301e083bcace0da232c3c7bb6091241fdfab31d7e3e
description: From the campaign member detail page, you can edit, delete, or clone a campaign member record. Additionally, if the campaign member is based on a lead, you can convert the lead; if the campaign member is based on a contact, you can create an opportunity.
products:
  - Sales Cloud
release: "264"
---
# Displaying and Editing a Campaign Member

From the campaign member detail page, you can edit, delete, or clone a campaign member record. Additionally, if the campaign member is based on a lead, you can convert the lead; if the campaign member is based on a contact, you can create an opportunity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79245e73">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79245e73 ">To view, edit, or remove campaign members:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79245e73 ">
            <p>Read on campaigns</p>
            <p>AND</p>
            <p>Read on leads</p>
            <p>AND</p>
            <p>Read on
              contacts</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in
              User Detail</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79245e73 ">To add campaign members:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79245e73 ">
            <p>Read on campaigns</p>
            <p>AND</p>
            <p>Edit on leads</p>
            <p>AND</p>
            <p>Edit on
              contacts</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in
              User Detail</p>
          </td>

        </tr>
      </tbody>
    </table>

To view the campaign member detail page, click the campaign member's name in the Name, First Name, or Last Name columns on the Campaign Members related list on a campaign detail page or on the Existing Members tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note To view a campaign member, you must have permissions on the campaign and the lead or contact. For example, to view a campaign member created from a lead, you must be able to view both the campaign and the lead.

To edit the campaign member detail page layout, from the object management settings for campaign members, go to Page Layouts, and then click **Edit** next to the page layout name.

 
| Action | Description |
| --- | --- |
| Editing a Campaign Member | To edit a campaign member, click **Edit** on the campaign member detail page, change the fields you want to update, then click **Save**. Fields derived from the contact or lead can only be edited from the lead or contact detail pages. If your administrator has enabled inline editing for your organization, you cannot use inline editing on the Status drop-down list on the campaign member detail page. Instead, click **Edit** on the campaign detail page to edit the Status drop-down list. |
| Cloning a Campaign Member | To clone a campaign member, click **Clone** on the campaign member detail page, then select a campaign and a contact or lead. Change the fields you want to clone for the new campaign member, then click **Save**. |
| Deleting a Campaign Member | To delete a campaign member, click **Delete** on the campaign member detail page. Deleting a campaign member record is permanent; the record is not recoverable from the recycle bin. However, the original lead or contact record is not deleted. |
| Converting a Lead | If the campaign member was created from a lead, you can click **Convert Lead** on the campaign member detail page to convert the lead. When you convert a lead, the campaign member is still a part of the campaign, but its type changes from lead to contact. |
| Creating an Opportunity | If the campaign member was created from a contact, you can click **Create Opportunity** on the campaign member detail page to create an opportunity. When you create an opportunity, the campaign member is still a part of the campaign. |