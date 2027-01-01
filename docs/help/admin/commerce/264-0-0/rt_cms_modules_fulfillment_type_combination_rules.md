---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a83ae0665f93f92e69623520593723152202325119c47f4d9c1d5017d297c7d
title: Fulfillment Type Combination Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_fulfillment_type_combination_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_fulfillment_type_combination_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 273b4818ad1d0a17a0695555591e09ef796d4fd5f0424c2db4a2caf49b5358ea
description: Configure fulfillment combination rules in Point of Sale CMS to prevent incompatible order types.
products:
  - Commerce
release: "264"
---
# Fulfillment Type Combination Rules

Configure fulfillment combination rules in Point of Sale CMS to prevent incompatible order types.

- Modern POS App Build: 8.10.0 or later.
    - 9.4.1 or later for bulk change
- Platform Support: iPad and iPhone
- Offline Support: no

Point of Sale enhanced Omnichannel by adding a configuration for fulfillment combination rules. This feature will allow merchants to block certain Omnitype combinations in the POS cart. This can be used, for example, if a store can't process an order that has the fulfillment types, Try at Store, Pickup Later, and Ship to Home in the same order.

1. In CMS, go to **Store Management > Store Settings > Store Fulfillment**.
2. Go to **Omni Settings** and select the pencil icon to configure settings.
3. Select **Advanced** next to the **Enable Mixed Cart mode** switch.
4. Select **Add** on the top right.
5. Select the combination of fulfillment types that aren't allowed with each other in the cart.
6. Select **Set > Save** to save the settings.

Any configured rules can be deleted by clicking the delete icon.

## Fulfillment Types - POS App Flow

Use the Point of Sale (POS) app to validate fulfillment rules configured in CMS.

After rules are configured in the CMS, the app will validate the rules if an order is submitted or if any tender is applied.

### Bulk Change

Starting with app build 9.4.1 or greater, enhancements were made to the feature allowing bulk edits within the cart. If certain combinations of items for delivery aren't allowed, associates can change all items that fall under these restrictions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note For app builds before 9.4.1, associates manually adjust the fulfillment types for each item to complete the order.

### Bulk Edit Limitations

There are limitations for bulk changes. For example, in the table, if the cart contains a custom-made item set for either "Ship to Home" or "Ship to Store" fulfillment, it isn't possible to bulk change it to either "Try At Store" or "In Store." This is because custom-made items aren't allowed to have a fulfillment type of either "Try At Store" or "In Store".

If switching the fulfillment type to "In Store", and there's serialized inventory involved, associates scan each item before proceeding. Additionally, if changing fulfillment types, our system conducts standard inventory and eligibility checks. Any items that are deemed ineligible or not in stock won't be included in the bulk edit.

   
| Cart Items | Fulfillment Type | Non-Permissible Bulk Change | Reason |
| --- | --- | --- | --- |
| Custom-made item and regular item | Ship to Home or Ship to Store | Try At Store or In-Store | Custom-made items aren't allowed to have a fulfillment type of "Try At Store” or “In Store” |
| Alteration item and regular item | In-Store | Ship to Home, Ship to Store, or Try at Store | Alteration items can only have the fulfillment type of "In Store" |
| Special item and regular item | Ship to Home | In-Store, or Pickup Later, or Pickup Nearby | Special items can only have the fulfillment type of "Ship to Home" |

### Known Issues & Restrictions

If switching the fulfillment type from "Ship to Home" to "In Store", and if an EPC/Serial Number is required, the associate receives scanning prompts based on the number of products, regardless of their individual quantities. For example, if Item #1 has one, and Item #2 has two, scanning is only needed twice instead of three times.