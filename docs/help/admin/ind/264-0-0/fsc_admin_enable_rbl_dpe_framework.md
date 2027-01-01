---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d24832575403a2e2d2d95a7197108c3040d12a0abdcd0f06a3847de9c04d6a16
title: Enable the RBL Using Data Processing Engine Framework (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_rbl_dpe_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_rbl_dpe_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b5a93d699777d633bd304078d4246123c298e9c35c00a4c46f7ce1f0af8df0e
description: To enable the new Rollup-by-Lookup (RBL) framework in your Salesforce org, enable the RBL Using Data Processing Engine setting. After you enable the new RBL framework, you can’t create, update, or delete any RBL rules in the old framework.
products:
  - Financial Services
release: "264"
---
# Enable the RBL Using Data Processing Engine Framework (Managed Package)

To enable the new Rollup-by-Lookup (RBL) framework in your Salesforce org, enable the RBL Using Data Processing Engine setting. After you enable the new RBL framework, you can’t create, update, or delete any RBL rules in the old framework.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Data Processing Engine isn't available in Government Cloud and Government Cloud Plus.

1. From Setup, in the Quick Find box, enter Financial Services, and then select **General Settings**.
2. Enable **RBL Using Data Processing Engine**.
    
    This setting prevents existing RBL rules from running in batch or asynchronous mode. But the rules continue to run in real time even after this setting is enabled.