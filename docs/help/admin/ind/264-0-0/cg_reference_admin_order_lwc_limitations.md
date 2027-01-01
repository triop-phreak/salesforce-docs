---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73c7bd311f5faa150431e75e04a7ed7a0b0c98579c743a70520e565f2b216d12
title: Advanced Order Limitations on the Desktop App (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_order_lwc_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_order_lwc_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d114a4e7922069ef75baddabb9c8d4e2fdbf9d52d1ca5c303e47902a911a89e
description: Certain functionalities, including product assortments and filtering options, aren't available for advanced orders on the Salesforce org. Keep these limitations in mind while placing an order through Lightning Web Component (LWC) on the Consumer Goods Cloud desktop app.
products:
  - Consumer Goods
release: "264"
---
# Advanced Order Limitations on the Desktop App (Enhanced Model)

Certain functionalities, including product assortments and filtering options, aren't available for advanced orders on the Salesforce org. Keep these limitations in mind while placing an order through Lightning Web Component (LWC) on the Consumer Goods Cloud desktop app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

These functionalities aren't available when you place orders through the desktop app:

- Selectable promotions, rewards, and hurdles
- Payment collection through methods such as cash, credit, or more
- Print order
- Fast order
- Order notes
- Copy order
- Signature capture during release
- Product add using a scanner
- Quantity suggestion for order items

When you configure order templates, orders through LWC manage assortments in specific ways. Here are the types of assortments and how they are handled in an order.

- **Authorization List**: Products from the authorization list are prepopulated and shown on the order items page. The authorization list determines the products using the listing modules and classification.
- **Customer Selling Assortment**: Products from the customer selling assortment can't be prepopulated and shown on the order items page. You can only see products from the customer selling assortment when you add products to an order from the Add Products page and the Customer Selling Assortment filter is selected in the order template.
- **Sales Document Assortment**: Products from the sales document assortment can't be prepopulated and shown on the order items page. You can only see products from the sales document assortment when you add products to an order from the Add Products page and the Sales Document Assortment filter is selected in the order template.