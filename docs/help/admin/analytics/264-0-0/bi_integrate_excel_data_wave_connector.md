---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9e9e992c7a4ec9f9e6a766f16b12e01a3974fbb3308e83e1db5dbcc91e9d817
title: Create Datasets Directly from Microsoft Excel Spreadsheets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_excel_data_wave_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_excel_data_wave_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0de798a47fa9c7c23f64c846e24db0b5c95644ecd3e64e8a4fef0169fa113b9
description: The Salesforce CRM Analytics Connector for Excel makes it easy to import data from Microsoft Excel 2013 to CRM Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create Datasets Directly from Microsoft Excel Spreadsheets

The Salesforce CRM Analytics Connector for Excel makes it easy to import data from Microsoft Excel 2013 to CRM Analytics.

The CRM Analytics Connector for Excel is available as an add-in for Excel 2013 on the desktop and Excel Online in Office 365. The Connector is available from the Office Add-In Store or your organization’s private add-in catalog. After you install the Connector just point and click to import data from Excel to CRM Analytics.

## Considerations When Using theCRM Analytics Connector for Excel

- To load Excel data when using a My Domain URL, such as MyDomainName.my.salesforce.com, save the data locally in .csv format, and then use the CRM Analytics .csv upload tool to load the data.
- Null measure handling isn’t supported when you load data using the CRM Analytics Connector for Excel. Null measure values are replaced with zeros in the resulting dataset, even if null measure handling is enabled in your org.

- **[Install the CRM Analytics Connector for Excel](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_wave_connector.htm&release=264.0.0&type=5)**  
    The Salesforce CRM Analytics Connector for Excel gives you a fast, easy way to import data from Excel 2013 into CRM Analytics.