---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40efa0aeb97525e409ac15714f108b711556ac50c9d5f826ec9f76429a239e1a
title: Configure Campaign Influence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_influence_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 828124320f486a9966c9ab65a7ecdc5b33365b1dd0c38cab109dbf6ccab5efcf
description: To enable Campaign Influence 1.0, add the Campaign Influence related list to Opportunity page layouts and decide whether to configure the optional auto-association settings.
products:
  - Sales Cloud
release: "264"
---
# Configure Campaign Influence

To enable Campaign Influence 1.0, add the Campaign Influence related list to Opportunity page layouts and decide whether to configure the optional auto-association settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58453e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58453e75 ">To set up Campaign Influence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58453e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note This information applies only to Campaign Influence 1.0 and not to [Customizable Campaign Influence](https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_customizable.htm&type=5&language=en_US) .

1. From Setup, in the Quick Find box, enter Opportunities, and select **Page Layouts**.
2. Select a page layout to work with.
3. Drag in the Campaign Influence related list.
4. To turn on auto-association, enter Influence in the Quick Find box, open **Auto-Association Settings**, and then select **Enabled**.
5. To customize auto-association, enter a time frame or other rules to limit when a campaign is auto-associated.
    
    ![Auto-Association page shows Campaign Influence Eligibility Limits and Auto-Association Rules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/campaigns/campaign_influence_1_auto_association.png)
6. Save your work.

When auto-association is enabled and the campaign meets the criteria that you specified, it’s added automatically to the related list on an open opportunity. The entry includes the contact’s name, contact role, and campaign member status.

If you don’t enable auto-association, users manually add campaigns to the related list.