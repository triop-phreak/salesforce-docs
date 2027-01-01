---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ed3af1c1e8167c607724347af101e01b547bf085e45cfa25d9fd77a78a49c8a
title: Accessing EFSTA Fiscal Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_accessing_efsta_fiscal_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_accessing_efsta_fiscal_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c60b4f70961b17c9c656181a25e06524152410170085294c94fec3ce164514c
description: Generate fiscal reports using Point of Sale and EFSTA to sign every transaction with TSE.
products:
  - Commerce
release: "264"
---
# Accessing EFSTA Fiscal Reports

Generate fiscal reports using Point of Sale and EFSTA to sign every transaction with TSE.

Point of Sale has partnered with EFSTA to provide TSE (which signs every transaction) and Fiscal reports generation. To obtain access to EFSTA's portal, contact Salesforce Customer Support.

1. Log in to the EFSTA portal ([Portal.efsta.net/dashboard](https://Portal.efsta.net/dashboard)).
2. Select **EFR** in the left menu to access a list of all stores along with their corresponding registers.
3. Identify the specific register for which you need Fiscal Data, and select the three dots located on the right side of that register. This will open a window.
4. In the window, select the ‌date range, and then select **Share Data**.
5. Copy the secret key provided within the window. Select the link at the bottom of the window.![Click Share Data and the Data Link in the ESFTA service portal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_esfta_share_data.png)
6. On the next page, select the required report and download it.![Download the ESFTA report in the Service Portal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_download_esfta_data_report.png)