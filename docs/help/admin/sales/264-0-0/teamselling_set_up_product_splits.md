---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a573326d95f19875005c405152f5c529741968f5cc97caf4cef7e30a617256ad
title: Add Opportunity Product Splits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_set_up_product_splits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_set_up_product_splits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c86cc42950722684757727439580a4f7d9ce69104be742bbc58fb2b09a70df84
description: To give team members credit for products they support in closing deals, add opportunity product splits to opportunity split types.
products:
  - Sales Cloud
release: "264"
---
# Add Opportunity Product Splits

To give team members credit for products they support in closing deals, add opportunity product splits to opportunity split types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78169e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78169e72 ">To create or edit splits for opportunity team members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78169e72 ">
              <p>Edit on opportunities</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Owner of opportunity record or above the owner in
                the role hierarchy</p>
            </td>

          </tr>
        </tbody>
      </table>

Before adding opportunity product splits, make sure to [enable opportunity splits](https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_enable.htm&release=264.0.0&type=5 "After meeting prerequisites, enable opportunity splits in Setup.").

1. In Setup, on the Opportunity Splits page, under Split Types Setup, click **Edit Split Types**.
2. In the opportunity split type to which you want to enable product splits, select **Include Product Split** and then **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)
    
    Important Opportunity product splits must be based on one of the following field combinations. Make sure field-level security is off for the fields you choose.
    
    - The Total Price field on Opportunity Line Item that rolls up to the Opportunity Amount field
    - A custom currency field on Opportunity Line Item that rolls up to a custom rollup summary field on Opportunity
3. After the confirmation message appears, click **Save**.
4. Show product splits on your opportunity record page so that your sales reps can view and work with them. To add the Opportunity Splits component to your opportunity record page, see [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).

When you launch the Edit Product Splits page, a 100% split is created for each product on the opportunity for all 100% validated split types.

#### See Also

- [Get Ready to Enable Opportunity Splits](https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_enable_prep.htm&release=264.0.0&type=5 "Before enabling opportunity splits check for mass operations in progress, inactive currencies, and automated process users related to opportunities.")
- [Administer Opportunity Splits and Opportunity Product Splits](https://help.salesforce.com/s/articleView?id=sales.opp_splits_setup.htm&release=264.0.0&type=5 "Make it easy for your sales reps to collaborate and share opportunity revenue by enabling opportunity splits and opportunity product splits and customizing them for your business processes.")
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Set Up Audit History for Splits and Opportunity Teams](https://help.salesforce.com/s/articleView?id=sales.teamselling_set_up_audit_history.htm&release=264.0.0&type=5 "Help your sales teams track changes to opportunity splits, opportunity product splits, and opportunity teams by enabling Audit History.")