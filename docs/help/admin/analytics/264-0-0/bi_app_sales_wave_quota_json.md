---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b440ce32cf1e320cafcc53fd4188863021fa81e054163aa383314a45d5029b0
title: Sales Analytics Quota Dataset JSON File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_wave_quota_json.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_quota_json.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 093e822287760986da10470f258aa5bb997324d3e64dc247bae363c9faa2eb3a
description: Use this file to update the Sales Analytics Quota dataset with your fiscal year start date if it’s not January 1.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Quota Dataset JSON File

Use this file to update the Sales Analytics Quota dataset with your fiscal year start date if it’s _not_ January 1.

Copy the contents of this file into an editor of your choice and change the `“fiscalMonthOffset”` value (shown in bold) to the month your fiscal period begins. In metadata, the numeral “0” stands for January, “1” stands for February, and so on, up to “11”, which stands for December. In the code below, the number is set to “4”, which stands for May. Use the number that represents the month your fiscal period begins. Then save the file and upload it to Sales Analytics following the instructions in [Forecasting and Quotas Data in Sales Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_update_dataset.htm&release=264.0.0&type=5 "Sales Analytics gives you a choice for how to include your team’s quotas depending on whether you use the Salesforce Forecasting feature to store quotas data.").

```
{
    "objects": [
        {
            "connector": "CSV",
            "fullyQualifiedName": "Quota_csv",
            "label": "Quota.csv",
            "name": "Quota_csv",
            "fields": [
                {
                    "fullyQualifiedName": "QuotaAmount",
                    "name": "QuotaAmount",
                    "type": "Numeric",
                    "label": "QuotaAmount",
                    "precision": 18,
                    "defaultValue": "0",
                    "scale": 0
                },
                {
                    "fullyQualifiedName": "StartDate",
                    "name": "StartDate",
                    "type": "Date",
                    "label": "StartDate",
                    "format": "yyyy-MM-dd",
					"fiscalMonthOffset": 4,
					"isYearEndFiscalYear": true

                },
                {
                    "fullyQualifiedName": "OwnerName",
                    "name": "OwnerName",
                    "type": "Text",
                    "label": "OwnerName"
                },
                {
                    "fullyQualifiedName": "Username",
                    "name": "Username",
                    "type": "Text",
                    "label": "Username"
                }
            ]
        }
    ]
}
```