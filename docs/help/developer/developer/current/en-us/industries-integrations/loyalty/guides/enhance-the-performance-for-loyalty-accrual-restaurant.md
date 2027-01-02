---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2e35cf5ab5e0e080c3950ea496a934cb20afeef298458481a93dd62653a094d
title: Enhance the Performance of Loyalty Accrual Restaurant API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/loyalty/guides/enhance-the-performance-for-loyalty-accrual-restaurant.md
canonical_url: https://developer.salesforce.com/docs/industries/loyalty/guide/enhance-the-performance-for-loyalty-accrual-restaurant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4afad8c0c20af873e139cef7f21d77767123216d0d706f23b121edebc7f36f0d
products:
  - Loyalty Management
---
# Enhance the Performance of Loyalty Accrual Restaurant API

After you deploy an integration app in your MuleSoft instance, you can extend the app in MuleSoft Anypoint Studio to meet your business needs.

Ensure that the integration app is deployed in your MuleSoft instance.

1. Log in to MuleSoft Runtime Manager.
2. From the Applications menu, select the deployed app.
3. Click the **Settings** menu.
4. From Worker Size, select **1 vCore**.
5. From Workers, select **2**.
6. Save your changes.

**important:** With the default Worker Size setting of 0.1 vCore scaled across one worker, the app can't meet the expected throughput of 60 TPS for loyalty accrual transactions. You must use a minimum of 1 vCore scaled across two workers to meet the expected throughput of 75 TPS for orders with 5 line items each.
