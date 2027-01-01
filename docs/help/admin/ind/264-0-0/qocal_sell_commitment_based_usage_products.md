---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c635ac26bb2ad743d58b088d8f5fb26bbdd409ec81b8a0cf88de4d32b277757c
title: Sell Commitment-Based Usage Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_sell_commitment_based_usage_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_sell_commitment_based_usage_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bc3413b1997f160b7f040807f03e40b09beef190ed60fae42dc76aefbf1838b
description: For selling commitment-based usage products, a sales rep must follow a three-step process—creating the anchor product, creating the commitment product, and linking the anchor and commitment products together.
products:
  - Revenue Cloud
release: "264"
---
# Sell Commitment-Based Usage Products

For selling commitment-based usage products, a sales rep must follow a three-step process—creating the anchor product, creating the commitment product, and linking the anchor and commitment products together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228850e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228850e74 ">To create quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228850e74 ">Create on Quotes</td>

          </tr>
        </tbody>
      </table>

Let’s take a scenario where a customer wants to purchase Quantum Bit Database—the anchor product, and wants to commit to 1,000 tokens to secure a discounted rate.

#### See Also

- [Build a Quote for Usage-Based Products](https://help.salesforce.com/s/articleView?id=ind.qocal_create_quote_for_usage_based_products.htm&release=264.0.0&type=5 "Create quotes for usage-based products that meet your customer’s needs. Review the resources included with the product, including the granted quantity and rates.")
- [Anchor Product with Token Commitments](https://help.salesforce.com/s/articleView?id=ind.qocal_token_support.htm&release=264.0.0&type=5 "A token acts as a virtual currency, such as Flex credits or Salesforce credits. In the token-commitment model, your user purchases a quantity of tokens that has a standard conversion rate to a dollar for each service, such as SMS and data.")
- [Create a Usage Commitment Asset Related Object](https://help.salesforce.com/s/articleView?id=ind.um_create_a_usage_commitment_asset_related_object.htm&type=5&language=en_US)

## Step 1: Quote and Assetize the Anchor Product

The anchor product represents the primary service that tracks the customer's consumption.

1. Create a quote and add the Anchor product—Quantum Bit Database Token Offering.
2. Under Quote Line Items, from the quick actions, click **Manage Usage Resources**.
    
    On the Manage Usage Resource page, the Usage Resources table shows the resources included in the product, for example, DB Storage, Compute Time. The table also shows the default token values for each resource, such as 10 tokens per GB.
3. Save the quote.
4. Generate the order, and activate it. The activation process creates an asset for the anchor product.

## Step 2: Quote and Assetize the Commitment Product

The Commitment product defines the minimum usage or spends and the discounted pricing.

1. Create a quote and add a commitment product from the catalog—Quantum Token Commitment.
2. Enter the commitment parameters. For example, the customer commits to 1,000 units of Quantum Tokens.
    
    For the commitment of 1000 tokens, a 6% discounted rate and an extra grant of 10 GB of storage and 10 minutes of compute time are provided.
3. Save the quote.
4. Generate the order, and activate it. The activation process creates an asset for the commitment product.

## Step 3: Link the Commitment to the Anchor Assets

To apply discounts available in the commitment product to the consumption of the anchor product resources, the two standalone assets must be tied together by using a junction object Usage Commitment Asset Related Object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can’t link multiple commitment products to the same anchor that have the same validity period.

1. From the App Launcher, find and select **Usage Commitment Asset Related Objects**.
2. Click **New**.
3. In the Related Object field, select Asset and then select the anchor product you assetized in Step 1 (Quantum Bit Database).
4. In the Asset field, select the commitment product you assetized in Step 2 (Quantum Token Commitment).
5. Select an effective start and end date.
6. Save your changes.

The commitment product is now configured. Whenever the customer consumes DB Storage or Compute Time against their Anchor product, the rating engine processes the consumption by using the 6% discounted rate provided by the linked Commitment.