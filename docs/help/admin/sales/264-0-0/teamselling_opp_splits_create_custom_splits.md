---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb08b679ab117b1d4a81d2f3e3f73a22140cfdceb52613fb0f5395f69ba8bb82
title: Customize Opportunity Split Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_opp_splits_create_custom_splits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_create_custom_splits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ce37ab03dfae9a47d23c55c9c7f0b7eb5ec6b20876b00ab870bf44cdec674a8
description: Revenue and overlay splits are supported on currency fields and summary fields that rollup to a currency field on opportunities by default. To reflect reps’ quotas and optimize support for sales operations, create up to six custom opportunity split types. Specify whether each custom type must always total 100%.
products:
  - Sales Cloud
release: "264"
---
# Customize Opportunity Split Types

Revenue and overlay splits are supported on currency fields and summary fields that rollup to a currency field on opportunities by default. To reflect reps’ quotas and optimize support for sales operations, create up to six custom opportunity split types. Specify whether each custom type must always total 100%.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52144e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52144e75 ">To create custom split types for
              opportunities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52144e75 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify
                All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Split on Opportunity Amount is the default currency field. You can create opportunity splits for any other standard currency field, roll-up summary fields, or custom currency fields, but not formula currency fields.

1. In Setup, use the Quick Find box to find **Opportunity Splits Settings**.
2. Click **Edit Split Types**.
3. Click **\+ Add a new split type** and define the settings.
4. Save your changes.

Custom opportunity split types are enabled through a background process. You’re notified by email when the process is finished. We recommend asking your users not to edit opportunity splits in the meantime.

#### See Also

- [Administer Opportunity Splits and Opportunity Product Splits](https://help.salesforce.com/s/articleView?id=sales.opp_splits_setup.htm&release=264.0.0&type=5 "Make it easy for your sales reps to collaborate and share opportunity revenue by enabling opportunity splits and opportunity product splits and customizing them for your business processes.")
- [Add Opportunity Product Splits](https://help.salesforce.com/s/articleView?id=sales.teamselling_set_up_product_splits.htm&release=264.0.0&type=5 "To give team members credit for products they support in closing deals, add opportunity product splits to opportunity split types.")