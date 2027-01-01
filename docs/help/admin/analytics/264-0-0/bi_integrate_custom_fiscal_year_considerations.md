---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0e9e77a07831bf8c0ab793c584f0b1deb11fa4f82c568c8eae9e2ba453beace
title: Custom Fiscal Years Inheritance Troubleshooting and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_custom_fiscal_year_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_custom_fiscal_year_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 148725d18f499680938ef3fd2ff1f3982fea6161e11e7276cc6768bdc58f324c
description: When you inherit custom fiscal year settings from Salesforce to CRM Analytics, use these tips for troubleshooting and keep these considerations in mind.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Custom Fiscal Years Inheritance Troubleshooting and Considerations

When you inherit custom fiscal year settings from Salesforce to CRM Analytics, use these tips for troubleshooting and keep these considerations in mind.

## Troubleshoot Custom Fiscal Years in CRM Analytics

Why don’t my datasets have custom fiscal year support?

If your datasets don’t support fiscal periods after you inherit custom fiscal years from Salesforce, run the dataset’s dataflow or recipe. Support begins after the dataflow finishes running.

Why doesn’t my dashboard filter have custom fiscal year options?

If your dashboard filter doesn’t give you the option of filtering by fiscal periods, run the dataflow for each dataset in the dashboard. Support begins after each dataflow finishes running.

It’s a new fiscal year, and suddenly CRM Analytics returns null for all dates?

If a date is out of range of a defined fiscal year inherited from Salesforce, CRM Analytics returns null. [Define a custom fiscal year in Salesforce](https://help.salesforce.com/articleView?id=admin_about_cfy.htm&language=en_US), then have CRM Analytics inherit it. Finally, run each dataset’s dataflow. After the dataflows finish running, CRM Analytics once again returns data instead of null values.

## Considerations and Limitations

- Custom Fiscal Years are not compatible with these SAQL Statements:
    - fill
    - timeseries