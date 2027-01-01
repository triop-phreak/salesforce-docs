---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bc86c49c7cba06d84f51569e6c929d8455f42048cefc9db403d3073a3b26d8e
title: Prepare a CSV File for Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_csv_file_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_csv_file_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a732ae2cc234da86a77aac7e9b9d7dbb739b40ca068516c74582e62fc78722e
description: Manufacturing suppliers across industries work closely with their customers to supply the products and components needed to manufacture equipment.
products:
  - Manufacturing
release: "264"
---
# Prepare a CSV File for Program Based Business

Manufacturing suppliers across industries work closely with their customers to supply the products and components needed to manufacture equipment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, a Tier-1 tire manufacturer in the automotive industry may supply parts, assemblies, and components as part of an OEM program by a car manufacturer. The overall sales process involves close collaboration with the OEM to get their program forecasts and program variant forecasts, and identify the parts and components that can be supplied to the OEM. The Tier-1 manufacturers may rely on third party research, such as IHS Markit, which provides production schedules per vehicle per assembly.

Manufacturers can use this research data, along with data obtained through collaboration, to populate program forecasts and program variant forecasts. Program Managers can then import the forecasts data using CSV files. Create two CSV files: one for the manufacturing program forecasts, and one for the manufacturing program variant forecasts. The Data Processing Engines use the manufacturing program forecasts and manufacturing program variant forecasts to generate manufacturing program component forecasts.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important Make sure that the CSV file includes data for all periods in the manufacturing program, otherwise the CSV upload may fail with errors.

1. **[Create a .CSV File](https://help.salesforce.com/s/articleView?id=ind.pbb_csv_template_guidelines.htm&release=264.0.0&type=5)**  
    Follow these guidelines when you prepare a .csv file for import.
2. **[Import Data From a .CSV File](https://help.salesforce.com/s/articleView?id=ind.pbb_csv_import_task.htm&release=264.0.0&type=5)**  
    Import data from a .csv file into a target object. Use this data to calculate supplier component forecasts, but only after you run data processing engine templates.