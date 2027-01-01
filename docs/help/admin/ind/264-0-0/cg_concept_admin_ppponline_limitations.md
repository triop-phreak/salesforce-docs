---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bfb25e57ba1914aec905281a72f3092ff46daa1252b6304730daaef86c8cad5
title: Penny Perfect Pricing Considerations (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_ppponline_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_ppponline_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f83692dea29b1a6701bf4b9ffc7be6cad751941037350e726691a418127f5d16
description: Review these considerations and limitations before you configure Penny Perfect Pricing for orders on the Consumer Goods Cloud desktop app.
products:
  - Consumer Goods
release: "264"
---
# Penny Perfect Pricing Considerations (Enhanced Model)

Review these considerations and limitations before you configure Penny Perfect Pricing for orders on the Consumer Goods Cloud desktop app.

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

- You can calculate prices for orders only if Compute Price is set as Offline (Button) or Offline (Edit Mode) in the order template.
- You can’t apply a header discount to an order.
- You can’t manually add a special price for a user.
- You can’t use order item custom attributes in condition search and the user exits.
- You can’t use the advanced promotions in the Consumer Goods Cloud desktop app.
- You can’t use the Multicurrency feature and currency conversion. You can calculate Penny Perfect Pricing based on the order currency (cgcloud\_Currency\_\_c), which is the currency of the corresponding Sales org. Thus, we recommend that you define the currency in the pricing conditions similar to order currency. However, if you set the currency as USD in the pricing condition and if the order currency is non-USD, the pricing calculations are done based on the order currency (cgcloud\_Currency\_\_c), and value conversions aren’t supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note  When you use the Consumer Goods Cloud desktop app and the Consumer Goods Cloud Offline mobile app, make sure that the user exit configurations in the desktop app are replicated for the mobile app.

#### See Also

- [Set Attributes from Order Template](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_attributes.htm&type=5&language=en_US)