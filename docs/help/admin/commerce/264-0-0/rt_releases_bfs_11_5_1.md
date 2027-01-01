---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7df45ab80956a430af7ec68fef085812fe69ae164fe765cf826ea34cbfa09f03
title: October Build Summary (11.5.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_11_5_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_5_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72be5e3171ff535f9db2e879b977e7e55a57cd46b0744291a5d75e27b4a42b6c
description: Build summary for Modern POS version 11.5.1, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# October Build Summary (11.5.1)

Build summary for Modern POS version 11.5.1, including what new features and changes it contains.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157424e36">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157424e39">Feature</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d157424e36 ">Discounts</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d157424e39 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_5_1.htm&amp;release=264.0.0&amp;type=5">Clarify Savings Information for Shoppers on Receipts</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d157424e36 ">Quotes</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d157424e39 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_5_1.htm&amp;release=264.0.0&amp;type=5">Send Quotes from Your Own Email System </a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Discounts

## Clarify Savings Information for Shoppers on Receipts

What it does: Inform shoppers of savings details on print and email receipts. The new Order Total Discount tag summarizes item-level, transaction-level, and promotion discounts applied to an order. The new Product Net Price (Multiquantity) tag shows shoppers how much they paid for an item after discounts. This information helps associates and shoppers understand the value of a purchase and the impact of discounts.

How: Add the ps\_o\_totaldiscount and the ps\_p\_netprice\_multiqty tags to any section of your print receipt template. Add the {order\_total\_discount} and {product\_total\_netprice} tags to any section of your email receipt template.

![The Order Total Discount PS Tag in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_total_discount_pstag.png)![The Net Price PS Tag in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_netprice_pstag.png)

Learn more: [Comprehensive Print Tags List](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag.")

## Quotes

## Send Quotes from Your Own Email System

What it does: Use the Quote SPI to send customers quotes from your email address rather than from Point of Sale. By using your own email system, you can better manage quote communications, track engagement, and maintain real-time visibility into quote activity.

How: In CMS, go to **Integrations |****Customer Connectors**. To send quote emails, select **ERECEIPT\_QUOTE**. To export quote details, select **QUOTE\_EXPORT**.

![The Quote Customer Connectors in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_send_quotes.png)

Learn more: [Create and Manage Customer Quotes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_create_manage_customer_quotes.htm&release=264.0.0&type=5 "Merchants can create and track customer quotes on the POS app. Each quote has a unique number and includes customer information. Store associates can work with customers on merchandise and pricing, either in-store or over the phone, and then email the quote for review or print it on A4 paper. Customers can save the quote, delete it, or complete the checkout process.")