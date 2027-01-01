---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0925e51fd5ddb1ed829fd5fc5ec04747686968a91b6d6104c82aa5f6984f83e
title: NetSuite Postings in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_netsuite_postings.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_netsuite_postings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af501e571b06548c26e40b5fffb5d3ac67a2e6b27354ce6c7e699fce869c806f
description: From Point of Sale CMS, resend data about invoices, payments, and refunds to NetSuite, if the original posting failed. Use the Successful Orders report to open a webhook, which posts the order to NetSuite and creates the required artifacts.
products:
  - Commerce
release: "264"
---
# NetSuite Postings in Point of Sale

From Point of Sale CMS, resend data about invoices, payments, and refunds to NetSuite, if the original posting failed. Use the Successful Orders report to open a webhook, which posts the order to NetSuite and creates the required artifacts.

The Point of Sale (POS) app creates records for invoices, payments, return authorizations, item receipts, credit memos, customer refunds, and so on in NetSuite as part of order processing flows.

The [Successful Order report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_successful_orders.htm&release=264.0.0&type=5 "View key sales transaction data such as order date, store ID, gross sales, and external order references in Point of Sale CMS. Monitor and analyze your sales operations.") in Point of Sale CMS shows the names of these external NetSuite items for reference. It also has an option to trigger the webhook, which posts the successful order to NetSuite. This in turn creates required artifacts if the external order posting to NetSuite had failed or not been triggered initially after the order was placed.

To see a report of successful orders in Point of Sale CMS:

1. In Point of Sale CMS, go to **ORDERS > Successful Orders**.
2. Configure the search filter and select **SEARCH**. Under the column titled "**External Order**", it can show two possible CTA options:![The search filter in Point of Sale CMS that shows the possible CTA options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_netsuite_postings_cms.png)
    
    1. **View References** — Displays all external or NetSuite artifacts that are created for this order. This option is only available if the order is posted to NetSuite and an External Order ID is available.
    
    1. **External Order ID** — This refers to NetSuite's internal record identifier for **SALES\_ORDER** or **INVOICE**.
    2. **Record Identifier** — This refers to NetSuite's internal record identifiers for various documents created in relation to Sales Order or Invoice.
    3. **Record Type** — The data under this column gives you the NetSuite's internal record identifiers for documents like **CUSTOMER\_PAYMENT**, **CREDIT\_MEMO**, and so on![The external reference details for an order in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_record_type.png)
3. **Repost**—If an External Order ID isn't available (that is, the order isn't created in the merchant's system), a Repost CTA shows instead. If selected, it launches the webhook, which posts the order to NetSuite. After launching, External or NetSuite artifact references are shown in the successful order report if the report is rerun.![A window asking you if you're sure you want to repost an order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_repost.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important NetSuite's internal record identifiers aren't the same as the ‌Sales Invoice number or Customer Deposit numbers.