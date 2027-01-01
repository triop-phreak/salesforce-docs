---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f037a5795b7f2b6797045cf0abb144b3dad8ff10cc7fbad5e6945fb35974cb2f
title: Perform Rollup-by-Lookup Calculations Faster with Data Processing Engine (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rbl_using_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_using_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fea40ec53b62f776d54ee26748eb07ea9dde8ec800d95acc1f94109d97e4bf4
description: Switch to the enhanced Rollup-by-Lookup (RBL) framework and use the superior processing power of CRM Analytics for faster calculation of RBL rules. The RBL framework lets you convert your existing RBL rules into Data Processing Engine definitions. These high-performance definitions significantly reduce the processing time to aggregate financial information. With Data Processing Engine, you have greater flexibility when defining or modifying RBL rules. For example, you can add multiple data sources, define joins and appends, and add formulas to your rules.
products:
  - Financial Services
release: "264"
---
# Perform Rollup-by-Lookup Calculations Faster with Data Processing Engine (Managed Package)

Switch to the enhanced Rollup-by-Lookup (RBL) framework and use the superior processing power of CRM Analytics for faster calculation of RBL rules. The RBL framework lets you convert your existing RBL rules into Data Processing Engine definitions. These high-performance definitions significantly reduce the processing time to aggregate financial information. With Data Processing Engine, you have greater flexibility when defining or modifying RBL rules. For example, you can add multiple data sources, define joins and appends, and add formulas to your rules.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Data Processing Engine isn't available in Government Cloud and Government Cloud Plus.

- **[Enable the RBL Using Data Processing Engine Framework (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_rbl_dpe_framework.htm&release=264.0.0&type=5)**  
    To enable the new Rollup-by-Lookup (RBL) framework in your Salesforce org, enable the RBL Using Data Processing Engine setting. After you enable the new RBL framework, you can’t create, update, or delete any RBL rules in the old framework.
- **[Convert RBL Rules into Data Processing Engine Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_convert_rbl_to_dpe.htm&release=264.0.0&type=5)**  
    Convert your existing RBL rules into Data Processing Engine definitions for faster calculations.
- **[Manage Data Processing Engine Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_view_dpe_definitions.htm&release=264.0.0&type=5)**  
    After the Rollup-by-Lookup (RBL) rules are converted to Data Processing Engine definitions, you can view or edit them in Data Processing Engine.
- **[Run Data Processing Engine Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_run_monitor_dpe_definitions.htm&release=264.0.0&type=5)**  
    You can run Data Processing Engine definitions in many ways. For example, you can use a flow, REST API, or Apex trigger. Use Monitor Workflow Services to track the progress and status of a definition run.
- **[Best Practices for Faster Processing (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_dpe_best_practices.htm&release=264.0.0&type=5)**  
    Before you run Data Processing Engine definitions, understand the best practices.