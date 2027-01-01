---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e1a4d8ebfc70bfec999ff3940a1250b829349342733d4bce57b2ae3b724779a
title: Product Catalog Management Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_product_catalog_management_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_product_catalog_management_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a9e3ea3d082dd15e3948415840d330e9b5ae5141043861795ccd7ef4225c63a
description: Large transaction processing doesn't support these Product Catalog Management features and configurations.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Management Limitations

Large transaction processing doesn't support these Product Catalog Management features and configurations.

- Apex Pricing: Apex Pricing isn't supported when using a Procedure Plan in conjunction with Product Discovery.
- Product Details Qualification: Qualification within Product Details is unavailable if the Configurator invokes Product Discovery to retrieve those details.
- Localization and Data Translation: Large transactions strictly require the use of PCM Cache. Because PCM Cache doesn't support localization, your organization can't have data translation enabled while using Large transactions.
- Data Security (FLS/RLS): Due to the mandatory use of PCM Cache, Field-Level Security (FLS) and Record-Level Security (RLS) aren't supported in Large transactions.
- Decision Tables: Large transactions exclusively support Advanced Decision Tables. Modifying the pricing procedure to use Standard or Custom Decision Tables is unsupported and will cause the procedure to fail.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note When saving a transaction with the Large Deal flag enabled, the Updating Transaction modal may appear twice if you navigate to the Browse Catalog while the save is in progress. Click **Got It** to dismiss each instance.