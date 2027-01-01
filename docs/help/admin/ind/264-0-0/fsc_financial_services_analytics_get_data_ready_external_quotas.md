---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57f22b3f343135f695de39e9e388e7af37d2617b8b4b78a2118daf34ff032118
title: Import Quotas Data to the Analytics for Wealth Management App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_get_data_ready_external_quotas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready_external_quotas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b92af1b5fb7eb766cab06b7580d75011726f2d33216d400e923c949e1ce7eae5
description: Follow these steps to add quotas data from an external source to the Analytics for Wealth Management app.
products:
  - Financial Services
release: "264"
---
# Import Quotas Data to the Analytics for Wealth Management App

Follow these steps to add quotas data from an external source to the Analytics for Wealth Management app.

1. Create a .CSV file with these fields, in this order, with exactly these names. Field names are case-sensitive:
    
    1. StartDate (in yyyy-mm-dd format)
    2. QuotaAmount
    3. OwnerName
    4. Username
    
    For an example, see [Analytics for Wealth Management Example Quota .CSV File](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_quota_csv.htm&release=264.0.0&type=5 "Here’s an example of the .CSV file you create to update the Analytics for Wealth Management quotas dataset.").
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Create and open .CSV files using only a UTF-8-compliant text editor. Opening them in Microsoft Excel or other spreadsheet software reformats .CSV files and makes them unusable in CRM Analytics.
2. Save the .CSV file to a location you can easily remember.
3. Create the app according to the instructions provided in [Create and Share the Analytics for Wealth Management App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_wealth.htm&release=264.0.0&type=5 "Follow these steps to create and share an app from the Analytics for Wealth Management template.").
4. Open the app, click Datasets, and locate the quotas dataset.
5. Click the triangle on the far-right side of the screen, and select **Edit**.
6. At the top of the next screen, locate the Replace Data icon, next to the gear, and click it.
    
    ![The Replace Data icon in the dataset editing screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/bi_replace_data_dataset.png)
7. Click **Select a file or drag it here**, locate the .CSV file you created, select it, and click Open.
8. On the next two screens, click **Next**. Then, click **Upload File** and **Replace**.

The next time the dataflow for your app runs, CRM Analytics adds fees and earnings metrics to relevant dashboards.