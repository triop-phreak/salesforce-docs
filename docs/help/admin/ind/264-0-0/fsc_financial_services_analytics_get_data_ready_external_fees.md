---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6566c683589a5794394a7b1b5608b8af74dee0acc48a60aec0c4994a39209c22
title: Import Earnings and Fees Data to CRM Analytics for Financial Services Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_get_data_ready_external_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready_external_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d183c3c5d5a8779be4f9593b5ff546d9d0040bcadb1712c9f514ce7722d1750
description: Follow these steps to add data about earnings and fees from an external source to the Analytics for Wealth Management and Analytics for Insurance apps.
products:
  - Financial Services
release: "264"
---
# Import Earnings and Fees Data to CRM Analytics for Financial Services Apps

Follow these steps to add data about earnings and fees from an external source to the Analytics for Wealth Management and Analytics for Insurance apps.

1. Create a .CSV file with these columns (field names), in this order, with these exact names. Column names are case-sensitive:
    
     
    | Name | Contents |
    | --- | --- |
    | product | Names of your financial products, such as Annuity, ETF,and Mutual Fund. |
    | id | A number that’s used to identify the fee/earning record. |
    | date | Date of the record in _mm-dd-yy_ format. |
    | fees | Amount of the fee for the record. |
    | revenue | Amount of the revenue for the record. |
    | commission | Amount of the commission for the record. |
    | aum | Amount of assets under management (aum) for the record. |
    
    For an example, see [Analytics for Wealth Management Example Earnings and Fees .CSV File](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready_example_csv.htm&release=264.0.0&type=5 "Here’s an example of the .CSV file you create to update the Analytics for Wealth Management and Analytics for Insurance earnings and fees datasets.").
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Create and open .CSV files using only a UTF-8-compliant text editor. Opening them in Microsoft Excel or other spreadsheet software reformats .CSV files and makes them unusable in CRM Analytics.
2. Save the .CSV file to a location you can easily remember.
3. Create the app according to the instructions provided in [Create and Share the Analytics for Wealth Management App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_wealth.htm&release=264.0.0&type=5 "Follow these steps to create and share an app from the Analytics for Wealth Management template.") or [Create and Share the Analytics for Insurance App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_insurance_app.htm&release=264.0.0&type=5 "Create an app from the Analytics for Insurance template and share it with your users.").
4. Open the app, click Datasets, and locate the earnings and fees dataset.
5. Click the triangle on the far-right side of the screen, and select **Edit**.
6. At the top of the next screen, locate the Replace Data icon, next to the gear, and click it.
    
    ![The Replace Data icon in the dataset editing screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/bi_replace_data_dataset.png)
7. Click **Select a file or drag it here**, locate the .CSV file you created, select it, and click Open.
8. On the next two screens, click **Next**. Then, click **Upload File** and **Replace**.

The next time the dataflow for your app runs, CRM Analytics adds fees and earnings metrics to relevant dashboards.