---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aafce931b11a2269c912037c41cc9205c05d52c7c79953dab7ab759060a16ff
title: Clone a Campaign with Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_clone_with_related.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_clone_with_related.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa266c520885f38118cb08e2b1dd3a9ef2a2b92248bc5c38a4262652b7107e0b
description: Clone a campaign record when it contains helpful details you want to use again. When you use the Clone with Related operation, you can choose which field values and related marketing assets to copy to the new campaign.
products:
  - Sales Cloud
release: "264"
---
# Clone a Campaign with Related Records

Clone a campaign record when it contains helpful details you want to use again. When you use the Clone with Related operation, you can choose which field values and related marketing assets to copy to the new campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Salesforce editions andall Account Engagement editions using a Salesforce connector</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45949e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45949e54 ">To clone a campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45949e54 ">
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in User Details</p>
            </td>

          </tr>
        </tbody>
      </table>

When you clone a campaign using the Clone with Related action, you can choose which types of related records to clone. For Salesforce-only users, you can include campaign member statuses. If you’re also using Account Engagement, you can select from snippet assignments, marketing forms, marketing links, and landing pages.

- Only records from the current, selected business unit are cloned.
- When you create records through a clone operation, the new records count toward storage limits in Account Engagement and Salesforce.
- Marketing form records include forms and form handlers.
- Marketing link records include custom redirects and files.
- To continue using previously used snippets in a cloned campaign, select Snippet Assignments during the clone operation.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_warning.png)

Warning In the new campaign record, some related record fields are overwritten with new or altered data. Review [Field Handling for Clone with Related](https://help.salesforce.com/s/articleView?id=sales.campaigns_clone_considerations.htm&release=264.0.0&type=5 "The Clone with Related operation saves campaign field values and relationships to available asset records. Some fields are altered during the clone process, such as the new campaign and asset IDs. Some fields can’t be duplicated, and appear blank on the new campaign or asset records.") for more information.

1. Open a campaign record, and click the action menu.
2. Select **Clone with Related**.
3. Select the types of related records that you want to clone, and save your work.

- **[Field Handling for Cloning Campaigns with Related Records](https://help.salesforce.com/s/articleView?id=sales.campaigns_clone_considerations.htm&release=264.0.0&type=5)**  
    The Clone with Related operation saves campaign field values and relationships to available asset records. Some fields are altered during the clone process, such as the new campaign and asset IDs. Some fields can’t be duplicated, and appear blank on the new campaign or asset records.
- **[Allocations for Cloning Campaigns with Related Records](https://help.salesforce.com/s/articleView?id=sales.campaigns_clone_with_related_limits.htm&release=264.0.0&type=5)**  
    Each campaign cloning operation can support a certain number of related records.