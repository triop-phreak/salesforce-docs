---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d0f83812f7b65b85a7bae3e4800f2bc30f2e3b4a31f6bd40a1ecdf380e1f69f
title: Derive Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_derive_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_derive_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e53c58dff53f24f97766258b0ea258f130211976959837f3938428b08c3b1f34
description: Derive a promotion to reuse a promotion to speed up the process of creating promotions. Deriving a promotion in Salesforce involves a structured process where the system automatically determines crucial dates and copies specific components from the source promotion.
products:
  - Consumer Goods
release: "264"
---
# Derive Promotions

Derive a promotion to reuse a promotion to speed up the process of creating promotions. Deriving a promotion in Salesforce involves a structured process where the system automatically determines crucial dates and copies specific components from the source promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

When you derive a promotion, the Commit Date of the new promotion is selected as its Date From value. Salesforce first calculates the offset, which is the difference between the In-Store Date of the new promotion and the In-store Date of the parent promotion. It then calculates the In-Store Date for the new promotion by adding the offset to the corresponding date of the parent promotion.

When a promotion is derived, Salesforce copies components from the source promotion to the new promotion based on the promotion template. The Copied Components field of the promotion template determines whether products, notes, and tactics are copied. The manual inputs of the parent promotion aren’t copied to the new promotion.

If the promotion template is configured to consider Account Product List, Salesforce copies only the products that belong to the Account Product List that's relevant to the anchor customer of the new promotion. If the sales org uses a time-dependent Account Product List, the products must be included in the list for at least one day during the timeframe of the new promotion.

## Importance of KAM Status When Deriving Promotions

If you configure products to be copied, Salesforce copies the fixed products of the promotion to the new promotion. If the Product Definition Level of the promotion is Tactic and, in the Copied Components attribute, if both tactics and products are configured to be copied, then Salesforce copies the products that are associated with a tactic to the new promotion. In both scenarios, only the products with a valid KAM status are copied to the new promotion. The products must have a valid KAM status on either the date or date range. This status is enabled by using the Consider Product KAM Status setting of the promotion template.

## Considerations for Deriving Promotions

- When a promotion is derived and tactics are configured to be copied, Salesforce doesn't copy the tactic-related funds to the child promotion tactic.
- You can’t derive every node of the customer or customer set. When deriving within a hierarchy (customer or customer set), ensure that the anchor of the child promotion is under the anchor of the parent promotion.
- You can use the metadata wizard or use BO APIs to customize the workflow to derive promotions. To know more about customizing the Derive Promotion workflow, see [Customize Derive Promotion Workflow](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/new_promotion_wizard_default.htm).

- **[Derive a Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_task_derive_a_promotion.htm&release=264.0.0&type=5)**  
    You can derive only committed promotions. Child promotions that are derived from a promotion contain a parent link to the promotion from which they were derived.