---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2856b3cfe52208f519dfc1c3f2a08175dbc23b5348592aab7f1afbf2149fdd6a
title: Configure Your Calendar Dataset (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_ed_cal_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_cal_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c948d59ff008d299e16aca4dd46c80433aa54e58dc49803dd969f04c0870d30a
description: You can configure the default calendar dataset to match your business calendar. Consider a scenario in which your business defines calendar data that is different from the default dataset. For example, the financial year of your business is between November and October, instead of the typical calendar year from April to March. Or, your business week starts from Thursday instead of Monday. Or, you have only four working days in a business week. In any of these scenarios, you can adjust the default dataset to reflect the changes that your business requires.
products:
  - Consumer Goods
release: "264"
---
# Configure Your Calendar Dataset (Optional)

You can configure the default calendar dataset to match your business calendar. Consider a scenario in which your business defines calendar data that is different from the default dataset. For example, the financial year of your business is between November and October, instead of the typical calendar year from April to March. Or, your business week starts from Thursday instead of Monday. Or, you have only four working days in a business week. In any of these scenarios, you can adjust the default dataset to reflect the changes that your business requires.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

The default calendar dataset contains these fields.

 
| Field Name | Description |
| --- | --- |
| start\_date | Start date of the interval in yyyy-mm-dd format. |
| end\_date | End date of the interval in yyyy-mm-dd format. |
| year | Format of the business year: yyyy. |
| week | Format of the business week: ww. |

To configure your business calendar according to the default calendar datasets, perform these actions.

1. Download the default CSV files.
    1. calendar.csv
    2. day\_calendar.csv
2. Redefine your business calendar in the CSV files.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important Ensure that the calendar data is in sync in both CSV files. For example, if your business week starts from Thursday, ensure that it matches in each CSV file.
3. Upload the files to these datasets in Salesforce org.
    1. Calendar Day
    2. Calendar