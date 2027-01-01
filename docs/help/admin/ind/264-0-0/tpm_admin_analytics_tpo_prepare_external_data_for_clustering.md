---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae4b81879902c09cc9e7bef716410365db9727315d15f3a64b65ee3b06a6e106
title: Preparing and Uploading External Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_prepare_external_data_for_clustering.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_prepare_external_data_for_clustering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb97df0b30c7e13adc17ae046dbb4396eaf3bdac2d9264f239857c3e38eeca8d
description: Before configuring the Clustering app, prepare the external dataset and TPO Calendar as CSV files with the field names and formats the machine learning model requires to cluster accounts and categories.
products:
  - Consumer Goods
release: "264"
---
# Preparing and Uploading External Data

Before configuring the Clustering app, prepare the external dataset and TPO Calendar as CSV files with the field names and formats the machine learning model requires to cluster accounts and categories.

### Required Editions

Ensure that the required external dataset, CSV file, and the Trade Promotion Optimization (TPO) Calendar are available to configure the Clustering app.

Use a CSV template file to load data from an external source.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>&nbsp;Editions with the TPM Revenue Prediction and Trade Promotion Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Use only a UTF-compliant text editor to create and open CSV files. If you open CSV files in non-compliant text editors, such as Microsoft Excel, then the CSV file gets reformatted and becomes unusable in CRM Analytics. To review the format requirements, such as data formats, see the [CRM Analytics External Data Format Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_ext_data_format.meta/bi_dev_guide_ext_data_format/bi_ext_data_schema_overview.htm).

Create a CSV file with the fields in the same order and with the same names as in the table. Field names are case-sensitive.

External Data   
| FIELD NAME | DATA TYPE | DESCRIPTION |
| --- | --- | --- |
| ProductId | Text | Unique identifier for the product. |
| WeekNum | Text | Indicates the year and week of the promotion in the format "YYYY-W#," providing a specific time reference for promotional activities. For example, "2021-W1" for the first week of 2021. |
| CustomerId | Text | Unique identifier for the customer. |
| NumStores | Text | Number of stores where the product is available. |
| Tactic2 | Numeric | Tactics used for the promotion. |
| Tactic3 | Numeric | Tactics used for the promotion. |
| Tactic1 | Numeric | Tactics used for the promotion. |
| Tactic6 | Numeric | Tactics used for the promotion. |
| BaselineUnits | Numeric | Initial baseline sales units. |
| ConsumerPrice | Numeric | Price at which the product is sold to consumers. |
| IsPromotion | Numeric | Indicates whether a promotion is active. |
| SalesDollars | Numeric | Total sales revenue generated. |
| SalesUnits | Numeric | Total units of the product sold. |
| Tactic10 | Numeric | Tactics used for the promotion. |
| Tactic4 | Numeric | Tactics used for the promotion. |
| Tactic5 | Numeric | Tactics used for the promotion. |
| Tactic7 | Numeric | Tactics used for the promotion. |
| Tactic8 | Numeric | Tactics used for the promotion. |
| Tactic9 | Numeric | Tactics used for the promotion. |

TPO Calendar   
| FIELD NAME | DATA TYPE | DESCRIPTION |
| --- | --- | --- |
| Year-WeekNumber | Text | Indicates the year and week of the promotion in the format "YYYY-W#," providing a specific time reference for promotional activities. For example, "2021-W1" for the first week of 2021. |
| WeekEnd | Date | Last day of the week. |
| WeekStart | Date | First day of the week based on the selected calendar. |