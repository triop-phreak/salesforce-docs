---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5f7b63692628a1d6eba0b6f623d7be71aee71174886696e4710d04364fa9190
title: Set Attribute Values in Order Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_map_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff9ef033dcb108736fe12f5922b98e60eabcd72907e0b211cb4ea186c5312baf
description: To use Penny Perfect Pricing for orders, make sure that these attributes are set in the Order Template object.
products:
  - Consumer Goods
release: "264"
---
# Set Attribute Values in Order Template (Enhanced Model)

To use Penny Perfect Pricing for orders, make sure that these attributes are set in the Order Template object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

In the Price Control Settings on Order Template, for the Price Type field you can select:

- Offline (Button): If you want a user to click a button to calculate an order price. This is the preferred option for complex pricing configurations.
- Offline (Edit Mode): If you want the order calculation to happen automatically whenever the quantity of a product is changed. Change the quantity of a product, and then click another product to calculate the price.

Consumer Goods Cloud supports orders for direct and indirect customers fully offline. Orders are based on different order types with Penny Perfect Pricing, fast order capabilities, promotion-based orders, and mobile printing. Promotion-driven orders based on conditions with constraints help users upsell. The system calculates a Penny Perfect Price based on flexible rules and pricing conditions.

You can initiate order calculation in these ways. The selection of either of the options depends on the complexity of pricing configuration.

- Manually using the Calculate button: This button is visible only if Price Type is set to Offline (Button) in the Price Control Settings section for the order template. For complex configurations, this option gives the best performance.
- Automatically by direct calculation: Calculation is initiated automatically when you edit the quantity of a product in an order and select another product in the disposal list. This is triggered only if you set Price Type to Offline (Edit Mode) in the Price Control Settings section for the order template.
    
    The accurately calculated result is:
    
    - Visible on mobile devices
    - Available in print friendly format
    - Stored in a pricing info file, which is attached to the order and synchronized to Salesforce. Users can review the pricing info in the online (desktop) system.

Order calculation stops if the mandatory conditions aren’t found. For example, if the base price is mandatory for a calculation process, but isn’t available for all the ordered products, the order isn't calculated. If Skip Selectable Promotion is selected for a specific discount, the calculation steps aren’t executed for the order items linked with selectable promotions. However, all other calculation steps, such as base price calculation, are executed for selectable promotion items.