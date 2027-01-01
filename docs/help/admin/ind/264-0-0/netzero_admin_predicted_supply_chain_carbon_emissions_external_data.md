---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faed9deeda8cebed8a515f92be9b9ef0caed9b02916e6c1a54f26fb035b8801f
title: Prepare Your External Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_predicted_supply_chain_carbon_emissions_external_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_external_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39792f96075967364ffd7de46eb9f6d2b68b7efb4de65a2cc9a51689cb203d92
description: External data that contains your company’s growth factors and USEEIO categories and the corresponding growth factors is required to predict carbon emissions from supply chain activities.
products:
  - Net Zero
release: "264"
---
# Prepare Your External Data

External data that contains your company’s growth factors and USEEIO categories and the corresponding growth factors is required to predict carbon emissions from supply chain activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the CRM Analytics for Net Zero add-on license</td></tr></tbody></table>

Create a CSV file containing your company’s growth factors. Ensure that the CSV file has these columns.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Ensure that the file has growth factor data for the baseline year. The growth factor data in the baseline year is used to forecast supply chain emissions for a future year.

 
| Column | Description |
| --- | --- |
| Year | Year for which the growth factor value is valid. |
| Growth Factor Name | Growth factors of your company. |
| Growth Factor Value | Values of the growth factors of your company. |

Create another CSV file containing USEEIO categories and the corresponding company growth factors. Ensure that the CSV file has these columns.

 
| Column | Description |
| --- | --- |
| USEEIO Category | USEEIO categories of your company’s growth factors. |
| Growth Factor Name | Growth factors of your company that correspond to the USEEIO categories. |