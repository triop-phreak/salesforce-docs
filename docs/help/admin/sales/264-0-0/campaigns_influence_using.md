---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cd82059303bf06498127045a8abf69f8a13a6be5a90ee57ed5e03f28b4e5732
title: Add Campaign Influence Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_influence_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a77fc626be284ad5c3199913091b575033e7441176f89aa096de44c8d51775c
description: You can track campaign influence manually by adding it to the Campaign Influence related list. When you add to a campaign manually, you don’t select a specific contact, so names and campaign member statuses aren’t shown.
products:
  - Sales Cloud
release: "264"
---
# Add Campaign Influence Manually

You can track campaign influence manually by adding it to the Campaign Influence related list. When you add to a campaign manually, you don’t select a specific contact, so names and campaign member statuses aren’t shown.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43889e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43889e75 ">To view the Campaign Influence related list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43889e75 ">
              <p>Read on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read on opportunities</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43889e75 ">To manually add influential campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43889e75 ">
              <p>Read on campaigns</p>
              <p>AND</p>
              <p>Read and Edit on
                opportunities</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in
                User Detail</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note This information applies only to Campaign Influence 1.0 and not to [Customizable Campaign Influence](https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_customizable.htm&release=264.0.0&type=5 "Campaign Influence is a tool that helps you attribute a percentage of success to influential campaigns. Two versions are available: Campaign Influence 1.0 for Salesforce Classic and Customizable Campaign Influence for Classic and Lightning Experience. The customizable version offers more flexibility in how you assign influence to your marketing activities.").

1. Open an opportunity record.
2. Find the Campaign Influence related list, and click **Add to Campaign**.
3. Enter a campaign name or use the lookup.
    
    ![Edit Campaign Influence form shows a campaign selected with the Primary Campaign Source field selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/campaigns/campaigns_influence_manual_add.png)
4. To allocate 100% of the influence to a campaign, select **Primary Campaign Source**.
    
    You can select only one campaign as the primary campaign source. To change the selection, deselect the checkbox on one campaign so that you can add it to another.