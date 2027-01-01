---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c22da9c91cd30fa4fbc3fb6b8ae4e7aa1d7221cc8791b14173341600c88a7a2a
title: Quantity Amendment Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_quantity_amendment_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_quantity_amendment_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a1fc325a02021b582007ef5e825f87aca52b97bdbd7ed7db693038919309a26
description: Explore a quantity increase (upsell) to see how the updated asset, fulfillment, and billing schedule reflect the change.
products:
  - Revenue Cloud
release: "264"
---
# Quantity Amendment Example

Explore a quantity increase (upsell) to see how the updated asset, fulfillment, and billing schedule reflect the change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159946e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159946e67 ">To amend assets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159946e67 ">
            <p>InitiateAmendment API permission set</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Sales Rep persona permissions</p>
          </td>

        </tr>
      </tbody>
    </table>

A quantity amendment is a common asset management operation. An account manager increases or decreases the quantity of an existing asset to match a customer's changing needs. This scenario traces the full end-to-end lifecycle of a quantity amendment, from the initial asset state through order creation, decomposition, fulfillment, billing, and the final asset state.

## Background

Cloud Kicks has an active Laptop Pro Bundle asset on their account. This asset was created when Cloud Kicks placed an order through their vendor, SmartBytes. The bundle includes both one-time and subscription-based products.

Product

Laptop Pro Bundle (LPB001)

Quantity

1

Bundle components

Laptop ($1,049.00), Mouse ($7.99), and a printer bundle

Bundle price

$1,150.00

Asset status

Active, lifecycle-managed

Cloud Storage Pro

Recurring subscription asset ($50.00/month)

## Business Scenario

Cloud Kicks is scaling their engineering team. They need to add four more laptop bundles for new hires starting next month. The account manager opens the existing Laptop Pro Bundle asset and initiates a quantity amendment directly from the asset record. This is a quantity increase (upsell) scenario. The total asset quantity goes from 1 to 5.

## Initiate the Amendment

The account manager goes to the Laptop Pro Bundle asset on the Cloud Kicks account. The asset record shows the Amend, Renew, and Cancel action buttons. The manager clicks Amend to open the amendment flow. Salesforce creates a quote that's prepopulated with the current asset configuration. The account manager updates the Laptop Pro Bundle quantity to 4.

The quote line items show the delta (the change), not the full quantity. The quote reflects 4 additional Laptop Pro Bundles, not 5 total. To initiate this change from the asset record, see [Amend Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_amend_assets.htm&release=264.0.0&type=5 "To meet changing customer needs and optimize revenue, use the asset lifecycle amendment action to modify products your customers purchased. The Managed Asset viewer on your Account or Contract page initiates these changes directly within the asset lifecycle.").

![An amendment quote for the Laptop Pro Bundle with a line-item quantity of 4, the delta being added, and a grand total of USD 4,600.00.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_amendment_quote.png)

## Create the Order

The account manager clicks Create Order from the amendment quote. The system generates an amendment order with these characteristics.

Order type

Amendment

Order status

Draft

Line items

Four Laptop Pro Bundles (the delta). Each bundle line item includes its components (Laptop and Mouse) at the bundle-defined quantities. The printer bundle is a separate bundle, so it's unchanged in this scenario.

Total amendment price

$4,600.00 (4 × $1,150.00)

The account manager activates the order. Order fulfillment and billing then take over.

![An activated amendment order for Cloud Kicks with four Laptop Pro Bundles and an order amount of USD 4,600.00.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_amendment_order.png)

## Order Decomposition

After the order is activated, Dynamic Revenue Orchestrator (DRO) takes over. For an amendment, DRO decomposes only the delta. It doesn't reprocess the original quantity. It creates fulfillment work only for the four new bundles. For a new-sale order, by contrast, DRO decomposes every line item into fulfillment tasks.

The result is a single fulfillment plan for the amendment order. The plan lists each order product with the action that applies to it. The amended components, the Laptop and the Mouse, show an Amend action, and the unaffected printer bundle shows No Change.

Based on the decomposition scope configured on each product, DRO decomposes the amended products into technical fulfillment work. In this example, decomposition generates one fulfillment order for the Laptop and one for the Mouse. When those fulfillment orders complete, the plan marks the amendment as fulfilled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If the amendment is a quantity decrease (for example, from 5 down to 3), DRO routes the negative-quantity line items through a de-provisioning lane. The lane then triggers return or deactivation workflows rather than shipping workflows.

![The fulfillment plan for the amendment order, marked Completed. The Order Product column shows an Amend action on the Laptop and Mouse and No Change on the printer bundle. The Decomposed Line Items column lists a fulfillment order for the Laptop and one for the Mouse.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_amendment_fulfillment.png)

## Billing Outcome

After order orchestration completes, billing handles the financial impact of the amendment. For a quantity increase, billing creates charges for the additional units.

Billing creates:

- A billing schedule for the additional units.
- An invoice line item that reflects the prorated amount for the current period.
- Full-period charges for subsequent billing cycles.

The four new Laptop Pro Bundles are prorated from the amendment effective date to the end of the current billing period. If Cloud Kicks is mid-cycle (for example, 15 days into a 30-day period), billing charges for the remaining 15 days at the daily rate, and then the full rate going forward.

For a quantity decrease, billing applies last in, first out (LIFO) pricing logic for negative deltas. The system credits the most recently added units first, and calculates a prorated credit from the effective date to the end of the billing period.

## Final Asset State

After DRO completes and billing processes the amendment, the Laptop Pro Bundle asset reflects the new reality. The Asset State Period (ASP) timeline now shows two entries.

1. Original state period: Quantity 1, from the original order date to the amendment effective date.
2. Current state period: Quantity 5, from the amendment effective date forward.

![The Asset State Periods list for the Laptop Pro Bundle, showing a first period at quantity 1 that ends when the amendment takes effect, followed by a second open period at quantity 5.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_amendment_asset_periods.png)

The ASP timeline gives you a complete audit trail. You can see exactly when the quantity changed and what the previous state was.

## Troubleshooting

The amendment order fails to activate

- Check that the original asset is in an Active state. You can't initiate amendments against assets in a Draft or Cancelled state.
- Verify that the decomposition configuration covers amendment order types. Some custom plans handle only new-sale orders.

DRO doesn't process after activation

Confirm that your orchestration configuration recognizes the order type. Amendment orders require orchestration rules that match on the amendment order record type.

Billing shows unexpected amounts

- Check the amendment effective date. Proration is calculated from this date, not the order activation date.
- For downsells, verify that LIFO is configured. Without it, the system credits at average cost rather than most-recent cost.

#### See Also

- [Amend Assets with the Managed Asset Viewer](https://help.salesforce.com/s/articleView?id=ind.qocal_amend_assets.htm&release=264.0.0&type=5 "To meet changing customer needs and optimize revenue, use the asset lifecycle amendment action to modify products your customers purchased. The Managed Asset viewer on your Account or Contract page initiates these changes directly within the asset lifecycle.")
- [Backdate Asset Transactions](https://help.salesforce.com/s/articleView?id=ind.qocal_backdate_asset_transactions.htm&release=264.0.0&type=5 "Apply an amendment, renewal, or cancellation to an asset with a past effective date so that the asset reflects the change from the date it took effect.")