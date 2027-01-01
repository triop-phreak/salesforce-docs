---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a5fdfcb448744652c5516c9f3c17ecb1c0c4c7ce5c796938e6c0728c47b0d70
title: Considerations for Creating a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_qli_import_user_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_user_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5082fd0700f7171867cfcbece53ecfd0134b92eda0ccba22493109220ce86316
description: Familiarize yourself with recommendations, supported products, required fields, and limits before creating your file.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Creating a CSV File

Familiarize yourself with recommendations, supported products, required fields, and limits before creating your file.

- Enter values for all required fields, which include ProductCode, RowNumber, and Quantity in the default template.
- Include the Billing Frequency if you turn on Billing.
- Provide the ProductSellingModelName for products with product selling models.
- Use unique values in the RowNumber column, though they appear in any order.
- Match the values in the ProductCode and ProductSellingModelName columns to the values defined in Revenue Cloud.
- Use unique values in the ProductName column to identify rows if they fail to process.
- Make sure that all associated products have product codes before attempting an import.
- Import only the root product to add a bundle product. Manually configure child products after the import finishes.
- Import the source product in the CSV file or ensure it exists in the quote to import a product that uses derived pricing.
- Refrain from importing usage-based products as they lack support.
- Import static product bundles and products with static attributes only after an admin configures the Data Processing Engine definition to populate related default records.
- Add quote line items to initial and amendment quotes.
- Avoid importing quote line items to renewal and cancellation quotes.
- Limit the CSV file to 1,000 rows, ensuring the total number of lines created doesn’t exceed 1,000.
- Import multiple files until you reach the quote line item limit per quote.
- Verify that the imported line items add to the first group if your quote contains groups.
- Use only comma-delimited CSV files that meet all readiness criteria. For more information, see [CSV File Readiness](https://help.salesforce.com/s/articleView?id=ind.prepare_csv_files.htm&language=en_US).
- When Quote Sync is enabled, the CSV file must include a value for the Sales Price field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important The error logs exclude ProductCode and RowNumber columns. If you import both root and child products of a bundle via CSV, the system adds them as separate products.