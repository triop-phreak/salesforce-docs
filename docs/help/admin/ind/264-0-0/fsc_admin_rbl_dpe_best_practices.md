---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe1e60a4d3ee15d2dec20a1b69ba11314b47b3784900267127bce004dec89916
title: Best Practices for Faster Processing (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rbl_dpe_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_dpe_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b28c58bd2889d50647c7d2f55a64b905621f59e099bd8acd85e419f495e3bf19
description: Before you run Data Processing Engine definitions, understand the best practices.
products:
  - Financial Services
release: "264"
---
# Best Practices for Faster Processing (Managed Package)

Before you run Data Processing Engine definitions, understand the best practices.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Data Processing Engine isn't available in Government Cloud and Government Cloud Plus.

- If you’re using person accounts in your org, disable updates to the Primary Contact field on the Account object.
- Disable the triggers on target objects. Or, you can configure your RBL users (users who run the RBL rules) to bypass the triggers. Disabling or bypassing the triggers improves the write-back performance.
- Group your Data Processing Engine definitions based on source and write-back combinations.

- **[Rollup by Lookup Examples (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_rollup_by_lookup_examples.htm&release=264.0.0&type=5)**  
    Real-world examples of using the Rollup by Lookup (RBL) framework in Financial Services Cloud to perform high-volume and complex calculations.

#### See Also

- [_Financial Services Cloud Administrator Guide_: Disable Updates to the Primary Contact Field on Accounts in Financial Services Cloud](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_disable_primary_contact_id.htm)
- [_Salesforce Help_: Data Processing Engine Best Practices](https://help.salesforce.com/articleView?id=reference_data_processing_engine_best_practice.htm&language=en_US)