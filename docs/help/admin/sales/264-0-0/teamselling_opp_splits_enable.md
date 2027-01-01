---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3e9989e8ecf9cb7311f82dbfcb0e6e7d447b958b53d372170d4ccc9e991f00d
title: Enable Opportunity Splits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_opp_splits_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed2a3b70d1f9df5f66485e72685936eef9d2a36308676e6fff98be272c53e656
description: After meeting prerequisites, enable opportunity splits in Setup.
products:
  - Sales Cloud
release: "264"
---
# Enable Opportunity Splits

After meeting prerequisites, enable opportunity splits in Setup.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74739e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74739e56 ">To enable opportunity splits:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74739e56 ">Modify All Data</td>
          </tr>
        </tbody>
      </table>

Before enabling opportunity splits, make sure to follow the steps in [Get Ready to Enable Opportunity Splits](https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_enable_prep.htm&type=5&language=en_US).

1. In Setup, go to Opportunity Team Settings and enable Team Selling.
2. Next, use the Quick Find box to locate Opportunity Splits Settings.
3. To tailor opportunity splits to your business process, you can make these customizations.
    
    - Rename or deactivate the default revenue and overlay splits, which are based on the Opportunity Amount field.
    - Define another currency field for splits, and specify whether splits on that field must total 100%. To do so, click **\+ Add a new split type**.
4. Click **Save**.
5. Help users create splits faster by selecting **Let users add members to opportunity teams while editing splits**. Otherwise, owners must add coworkers to an opportunity team before adding them to a split.
6. Select the opportunity page layouts where you want to include the Opportunity Splits related list. You can also include the related list in page layouts that users have personalized.
7. To start splits enablement, click **Save**.
    
    We send an email with the status throughout the process, and notify you when splits are enabled.
8. After you enable splits, set up the Opportunity Splits component on your opportunity record page so your sales teams can view and work with opportunity splits and opportunity product splits. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US) in Salesforce Help.

The opportunity owner records added during splits enablement use more data storage.

If the opportunity owner isn’t on the opportunity team, the opportunity owner is added to the team during the splits enablement. The owner is assigned 100% of the split amount. Users can adjust the amount on splits that they create.

#### See Also

- [Monitor Data and Storage Resources](https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorresources.htm&type=5&language=en_US)
- [Add Opportunity Product Splits](https://help.salesforce.com/s/articleView?id=sales.teamselling_set_up_product_splits.htm&release=264.0.0&type=5 "To give team members credit for products they support in closing deals, add opportunity product splits to opportunity split types.")
- [Set Up Audit History for Splits and Opportunity Teams](https://help.salesforce.com/s/articleView?id=sales.teamselling_set_up_audit_history.htm&release=264.0.0&type=5 "Help your sales teams track changes to opportunity splits, opportunity product splits, and opportunity teams by enabling Audit History.")