---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97c67bfbfe98ec1ec7852d2bba00546f81d7aca0ad711c6b047e7f7f089212e1
title: Discontinued Products in Account Plans and Customer Business Plans (CBPs)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_discontinued_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_discontinued_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05c9ff3bf367de0246327ae54bfbb5b2d7132d2999e643c7773a67f2d450367d
description: Include actuals data from discontinued products in customer business plans and account plans to capture sales from leftover inventory, and control how far back discontinued products are considered.
products:
  - Consumer Goods
release: "264"
---
# Discontinued Products in Account Plans and Customer Business Plans (CBPs)

Include actuals data from discontinued products in customer business plans and account plans to capture sales from leftover inventory, and control how far back discontinued products are considered.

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

Even if a product is no longer actively sold, it can still generate sales through leftover inventory.

Improve the accuracy of customer business plans (CBPs) and account plans by including actuals data from discontinued products.

You can control how far back discontinued products are considered in the CBP or account plan

If a product is discontinued, make sure that the product is still in the product assortment and that its end date has elapsed. Note that if you choose to include discontinued products, they’re treated like any other product in the customer business plan (CBP) and the account plan. They're included in related manual input and batch calculations. They're also included in real-time reports and key performance indicator (KPI) exports.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Products must be part of a product assortment to be considered as discontinued. Otherwise, they don’t appear in the CBP or account plan, and they aren’t used in any of their calculations.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example You recently discontinued a popular soda flavor, Citrus Blast. Although the product is no longer available for sale and it has passed its end date in the product assortment, it can still generate sales through leftover inventory. If you turn on discontinued products, Citrus Blast continues to appear in the CBP and account plan and you can track all of its actuals data such as volume, revenue, and spend.