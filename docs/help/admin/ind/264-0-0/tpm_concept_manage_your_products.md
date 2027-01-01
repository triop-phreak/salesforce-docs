---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd69f7e694df059cf81034eae80893e4660eacb2fa35842a00fd71620a8b8c50
title: Manage Your Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_manage_your_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_manage_your_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12ac65b5e7a8e6ccfe56ccedb3f9439c1e889d757a2d5a10420dc309f7ef8081
description: You can add promotion products at the promotion level based on the Product Definition Level setting in the promotion template. When the Product Definition Level is set to Promotion, you can add products at the promotion level and exclude products at the tactic level on the Spend Planning card. You can't add products at the tactic level.
products:
  - Consumer Goods
release: "264"
---
# Manage Your Products

You can add promotion products at the promotion level based on the Product Definition Level setting in the promotion template. When the Product Definition Level is set to Promotion, you can add products at the promotion level and exclude products at the tactic level on the Spend Planning card. You can't add products at the tactic level.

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

When you add a product to a promotion, Salesforce applies the product to all existing promotion tactics. When you add a new tactic to the promotion, the new tactic inherits the promotion products. Excluding a product from a tactic doesn't affect other tactics in the promotion.

Depending on the Product Definition Policy setting in the promotion template, your business admin can specify whether you add products dynamically, manually, or both.

The Product Definition Policy setting includes these options:

- **Dynamic:** Products are automatically added by using filters to create a rule-based list. Because products are managed at the promotion level, Salesforce adds the resolved products to the promotion and applies them to all associated tactics. The included products update dynamically as master data changes, ensuring that the list always reflects all products that match the rule. Two conditions preserve a product on the promotion or its tactics regardless of the rule:
    - **Actuals or payments:** If a tactic actual or a payment is linked to a tactic for a product, Salesforce automatically includes and retains that product on the tactic, even if the product no longer matches the filter criteria. This retention occurs because a recorded external record already exists for the product.
    - **Frozen status:** When you freeze a promotion, Salesforce runs product resolution one final time to capture the current matching set, and then locks the product list. After you freeze a promotion, Salesforce doesn't add new dynamic products when product master data changes. However, if an actual arrives for a product that isn't on the frozen list, Salesforce still includes that product on the tactic.
- **Static:** Products are added manually to create a manual list. Search for and select category products to include in the promotion. You can search by using filters, product codes, or descriptions. You can't add products to a frozen promotion.
- **Dynamic and Static:** Combines both rule-based filters and manually selected products. When the Product Definition Policy setting is set to Dynamic and Static, clicking the Manage Products button always opens the dynamic filter window first. You can then access the Add Fixed Products window from the filter window.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note In the UI, the manual selection mode is labeled Static, which corresponds to adding fixed products.

You can add up to 900 products to a promotion.

**Manage Products Button Behavior**

The promotion includes a Manage Products button that opens a specific window based on the promotion template's Product Definition Policy setting. Each window manages only its designated product type.

  
| Product Definition Policy | Manage Products Opens | Managed Products |
| --- | --- | --- |
| Dynamic | Filter window | Dynamic products |
| Static | Add Fixed Products window | Manually selected products only |
| Dynamic and Static | Filter window with an Add Fixed Products button | Both dynamic and manually selected products |

Use the filter window to manage dynamic products. The include and exclude checkboxes in this window follow the **Dynamic Product Filter Controls** setting on the promotion template. The **Add Fixed Products** window shows only manually selected products, not products added by dynamic filters.

## Dynamic Product Filter Controls

On the promotion template, in **Product Settings**, **Dynamic Product Filter Controls** determines whether the include and exclude checkboxes appear in the dynamic product filter.

To keep the checkboxes visible, set **Dynamic Product Filter Controls** to **Enabled**, or leave it blank. Deselect a checkbox to exclude a matched product. Select the checkbox again to re-add that product.

To remove the checkboxes from the filter when **Product Definition Policy** includes **Dynamic**, set **Dynamic Product Filter Controls** to **Disabled**. Previously excluded products remain excluded. Save the template and refresh your browser before opening **Manage Products**. The **Add Fixed Products** checkboxes stay available.

If a product displays in the promotion's product grid and volume or pricing pages but doesn't show in the Add Fixed Products window, the product was added dynamically by a rule rather than manually. This scenario can occur even when the template's Product Definition Policy is set to Static. For example, if you create a promotion by using the Metadata Wizard through the New TPM Promotion button and configure the wizard to select product criteria such as Brand, that selection acts as a filter. Salesforce automatically includes every product associated with that brand as a dynamic product. Because the Add Fixed Products window lists manually selected products only, a Static template doesn't provide a filter window to manage or remove rule-matched products.

To view and remove products included by a rule, make sure that the promotion template permits dynamic products. To remove rule-matched products, change the template's Product Definition Policy setting to Dynamic and Static, and then select Manage Products to open the filter window. Products matched by the filter, such as brand products, appear in the window. When **Dynamic Product Filter Controls** is set to Enabled or left blank, deselect a product to remove it.

To include manually selected products only, use a Static template and avoid configuring filter-style product criteria, such as Brand, in the Metadata Wizard. To combine rule-based and manually selected products in one location, set the Product Definition Policy setting to Dynamic and Static.

If you configure the promotion template to consider the account product list, only products included in the anchor customer's list are available for promotion planning. If your sales organization uses a time-dependent account product list, only products that belong to the product assortment for at least 1 day during the promotion are available for promotion planning. If your sales organization uses a global account product list, Salesforce uses the anchor customer's list to determine the relevant products for the promotion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If you select Exclude BOM in the BOM Handling field of the promotion template, Salesforce excludes bill of materials (BOM) products from promotions.

For the account plan, Salesforce evaluates the product list based on the sales organization configuration of the customer selected in the filter. This list doesn't apply to the Trade Calendar view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The filter values show only products that are relevant for the promotion.

- **[Set the ClearAllInPromotionManageProducts Custom Setting](https://help.salesforce.com/s/articleView?id=ind.tpm_custom_setting_mng_prds.htm&release=264.0.0&type=5)**  
    To use Clear All in the Manage Products page of a promotion, create and enable this custom setting. By default, this setting is disabled.
- **[Use Filters to Add Products](https://help.salesforce.com/s/articleView?id=ind.tpm_task_add_products_dynamically_using_filters.htm&release=264.0.0&type=5)**  
    The product filters that appear in the promotion depend on the sales org that you selected in the promotion template.