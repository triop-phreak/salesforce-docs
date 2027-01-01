---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8e72c5f3cbdcdd4ec8c6b45623cd40c554d20d49f77368a4c62d8a95878f3d8
title: Build a Quote for Usage-Based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_quote_for_usage_based_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_quote_for_usage_based_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 563867ad92cfe801317061c79815fa0f65add22fc8eb75ffbcc47efd68a69e18
description: Create quotes for usage-based products that meet your customer’s needs. Review the resources included with the product, including the granted quantity and rates.
products:
  - Revenue Cloud
release: "264"
---
# Build a Quote for Usage-Based Products

Create quotes for usage-based products that meet your customer’s needs. Review the resources included with the product, including the granted quantity and rates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136275e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136275e72 ">To create quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136275e72 ">Create on Quotes</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Quotes**.
2. Select a quote.
3. Click **Browse Catalogs**.
4. Select a pricebook, and save your changes.
5. Select a product, and click **Add**.
    
    To add a product with a future date, add the product to the quote line item by using the Related tab. Before refreshing the price, edit the quote line item record and update the start date to the required future date. The related grants and policy records are created based on the specified start date.
    
    The product is added to the quote as a quote line item.
6. On the quote line item for the product that you added, click **Manage Usage Resources**.
7. Under Line Item Details, select the binding type.
    
    |  |  |
    | --- | --- |
    | Self | Binds the line item with the same product that the line item is added to. This option is available only for Anchor products. |
    | Target | Binds the line item with a product, account, contract, or custom object. When you select a target, you must select a binding target type and the binding target that the line item is to be bound to. This option is available only when the product in the line item is of the usage model type Anchor or Pack. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note When you create a quote by converting an opportunity, the quote details are automatically populated with the account name. If you add a product as a line item to this quote and attempt to bind the line item product to the same account on the Manage Usage Resources page, the account name doesn't populate automatically as the binding target. You must manually select the account name as the binding target.
8. If you select **Binding Type** as the target, then select the binding target type. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d136275e197-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d136275e197-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d136275e197-option" id="d136275e208">Product</th>

            <td style="vertical-align:top;" headers="d136275e197-desc d136275e208">
              <p>Binds the usage to a specific product. When you select this binding type, you can
                either set <strong class="uicontrol">Binding Scope</strong> to the existing asset or line item.
                With this option, you have the flexibility to bind the current line item to another
                line item, which is part of the same quote or order. </p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d136275e197-option" id="d136275e223">Custom</th>

            <td style="vertical-align:top;" headers="d136275e197-desc d136275e223">Binds the usage to a custom object. This is for use cases where you want to
              track the usage against a unique object that isn't a standard Salesforce
              object.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d136275e197-option" id="d136275e232">Account</th>

            <td style="vertical-align:top;" headers="d136275e197-desc d136275e232">Binds the usage to a specific account, which is useful for tracking all usage
              associated with an account.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d136275e197-option" id="d136275e241">Contract</th>

            <td style="vertical-align:top;" headers="d136275e197-desc d136275e241">Binds the usage to a specific contract that makes sure that usage is billed
              according to the terms of a specific agreement.</td>

          </tr>
        </tbody></table>
9. Review the usage resources that are included in the product and their rates.
    
    If you have trouble viewing rates for usage resources, check that your rating discovery procedure includes the latest elements. If your procedure doesn't have the latest elements, clone the Default Rating Discovery Procedure and reapply your customizations. For more information, see [Clone the Default Rating Discovery Procedure](https://help.salesforce.com/s/articleView?id=ind.rm_clone_the_default_rating_discovery_procedure.htm&type=5&language=en_US).
10. If necessary, to update and apply the negotiated rates, select **Override Rate**.
11. To view details of a specific usage resource, click the usage resource.
    
    A pane on the right side shows the details of the rate cards, tier rates, and policies, such as rollover, refresh, and aggregation policies, governing that resource.
12. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Let’s say you’re a salesperson and you've successfully negotiated a special deal with Tech Innovators. Tech Innovators, a leading company in data-driven solutions, uses the Acme suite of products. The final quote reflects these key points:

- A discount on your Acme Analytics API, which is a token-rated anchor product. The customer wants more calls at a lower rate.
- A special discount on their Acme Cloud Storage, which is a token commitment product. They’ve agreed to a monthly token commitment in exchange for a percentage discount.
- A per-unit rate for your Data Processing Suite, which normally uses tiered pricing. The customer wants a simple, consistent price, no matter the volume.

Here’s how you use the Manage Usage Resources interface to modify the negotiated rates.

- For Acme Analytics API—on Manage Usage Resources page, in the Usage Resources table, update the grant quantity from 10,000 to 15,000 tokens and the applicable rate from $0.50 to $0.45 per token.
- For Acme Cloud Storage—on Manage Usage Resources page, in the Commitment Rate column, update the value to 10%.
- For Data Processing Suite—on the Manage Usage Resources page, under Resources and Grants, select **Override Rate**. Then, enter your negotiated per-unit price of $7.50 per GB.

#### See Also

- [Quotes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_quotes.htm&type=5&language=en_US)
- [Amending, Renewing, and Canceling Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_assets_in_revenue_lifecycle_management.htm&release=264.0.0&type=5 "Use Revenue Cloud to manage the products or assets that your customers purchase. With this feature, your sales reps can amend, renew, or cancel assets to meet the needs of your customers.")
- [Considerations for Managing Usage Selling Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_usage_selling.htm&type=5&language=en_US)
- [View Applicable Rates for Individual Assets](https://help.salesforce.com/s/articleView?id=ind.um_track_usage_with_unified_dashboard.htm&type=5&language=en_US)