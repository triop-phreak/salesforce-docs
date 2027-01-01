---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e7032a2c6dfcc54ec634bc9850d033be5e59baff935be4e798f884356b6be42
title: Generate a PBL Report in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_pbl_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_pbl_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dc0307b405113121dc60f816364d5c60becacde37524ccf288492b93453511a
description: The Pay by Link report shows details that can help with tracking transactions and reconciliation. These details include the gross sales of a store and the sales/percentage of the different payment links.
products:
  - Commerce
release: "264"
---
# Generate a PBL Report in Point of Sale CMS

The Pay by Link report shows details that can help with tracking transactions and reconciliation. These details include the gross sales of a store and the sales/percentage of the different payment links.

1. In CMS, go to **Store Management** | **Reporting and Analytics** | **Pay By Link Report**.
2. Configure the search filters.
3. Click **Generate Report**.

After you've generated your report, you can view additional information at the store level by clicking **VIEW** under PBL Transaction Details. On this screen, you can view the card type made with the transactions, card amount, order number, and so on. Note that the report excludes any pending orders:

- **Remote PBL Transactions**: These may be in a pending state, but they won't appear on the PBL report until the payment is completed and approved.
- **In-Store PBL Transactions**: These don't have a pending state. If a payment isn't made within a specific time frame (for example 24 hours), it'll be listed in the Failed Orders report.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip For a comprehensive list of updated sales terminology and definitions, see [Sales Reporting Glossary of Terms and Definitions](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_reporting_glossary.htm&release=264.0.0&type=5 "To understand sales data, use this glossary of terms commonly seen in sales and app reports in Point of Sale.").