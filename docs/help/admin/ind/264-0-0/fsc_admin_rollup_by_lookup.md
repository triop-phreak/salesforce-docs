---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a31fde3221893b4ff7a913fcd6ac46f4ee867825b402a49176d3e9fa6b8b4ea
title: Rollup By Lookup Rules (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rollup_by_lookup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_by_lookup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83c0ec78cd9e367a3a7377e7276472ab3edb7c8ae3ef875a321b8279ae510b2b
description: Rollup By Lookup (RBL) rules aggregate your data at a high level. When you edit a financial account record or primary group membership, the RBL configuration updates the corresponding RBL client- and group-level summaries.
products:
  - Financial Services
release: "264"
---
# Rollup By Lookup Rules (Managed Package)

Rollup By Lookup (RBL) rules aggregate your data at a high level. When you edit a financial account record or primary group membership, the RBL configuration updates the corresponding RBL client- and group-level summaries.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

RBL rules are available only for Assets and Liabilities, Claims, Financial Accounts, Financial Account Roles, Insurance Policies, and Revenues objects.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_warning.png)

Warning We don’t recommend or provide support for creating or customizing Financial Services Cloud RBL rules.

- **[Rollup By Lookup Configuration and Criteria Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_configurations.htm&release=264.0.0&type=5)**  
    Use Rollup By Lookup Configuration and Rollup By Lookup Criteria fields to control when RBL rules are triggered.
- **[Packaged Rollup By Lookup Configurations (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_packaged_configurations.htm&release=264.0.0&type=5)**  
    Financial Services Cloud supports these packaged RBL configurations.
- **[Enable Rollup By Lookup Rules (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_rbl.htm&release=264.0.0&type=5)**  
    Enable RBL rules for client- and group-level rollups.
- **[Perform Rollup-by-Lookup Calculations Faster with Data Processing Engine (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_using_dpe.htm&release=264.0.0&type=5)**  
    Switch to the enhanced Rollup-by-Lookup (RBL) framework and use the superior processing power of CRM Analytics for faster calculation of RBL rules. The RBL framework lets you convert your existing RBL rules into Data Processing Engine definitions. These high-performance definitions significantly reduce the processing time to aggregate financial information. With Data Processing Engine, you have greater flexibility when defining or modifying RBL rules. For example, you can add multiple data sources, define joins and appends, and add formulas to your rules.