---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d10868dac2459cca2b6e202c3776f97b43aa307a14a2c691d1c0e51ea7eb0fbc
title: Post Upgrade Steps for Trade Promotion Management Spring ’24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_upgrade_considerations_248.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_upgrade_considerations_248.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bec356545b6f8cca27f08bbcc2e705446d1c861c9ffeed4c0515a0cece435a8
description: Customers upgrading to Trade Promotion Management Spring ’24 or later must follow additional steps to be able to use these new enhancements added to Trade Promotion Management Spring ’24.
products:
  - Consumer Goods
release: "264"
---
# Post Upgrade Steps for Trade Promotion Management Spring ’24

Customers upgrading to Trade Promotion Management Spring ’24 or later must follow additional steps to be able to use these new enhancements added to Trade Promotion Management Spring ’24.

- Create a business year that spans from 360 to 380 days and can start on any day of the month.
- Edit past KPIs when edit mode is set to All or Total.

- **[Ease Restrictions For New Business Years](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_future_business_years.htm&release=264.0.0&type=5)**  
    To create a business year that spans from 360 to 380 days and can start on any day of the month, remove these restrictions on the business year and sales organization objects.
- **[Edit Totals Derived From Past KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_adjust_past_kpis.htm&release=264.0.0&type=5)**  
    If you enable editing for past KPIs and the edit mode is All or Total, remove the corresponding validation rule for the KPI definition object.