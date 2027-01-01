---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 174b9f58b305bceffc990ac7954880b92f07080714e3e71f38fe5d704f516eee
title: Convert RBL Rules into Data Processing Engine Definitions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_convert_rbl_to_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_convert_rbl_to_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1de2191b7928b00b5753864db7b2c6031183ab2cd585faad6fbe8c1f9094001a
description: Convert your existing RBL rules into Data Processing Engine definitions for faster calculations.
products:
  - Financial Services
release: "264"
---
# Convert RBL Rules into Data Processing Engine Definitions (Managed Package)

Convert your existing RBL rules into Data Processing Engine definitions for faster calculations.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

The RBL Using Data Processing Engine framework must be enabled before you can convert your RBL rules into Data Processing Engine definitions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Data Processing Engine isn't available in Government Cloud and Government Cloud Plus.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Financial Services, and then select **General Settings**.
2. Review and assign permissions to work with Data Processing Engine.
    
    Your Salesforce org and users require permissions and access to create, activate, and run Data Processing Engine definitions. The Analytics Cloud Integration User profile requires Read access on all the objects and fields selected in the Data Source node. The writeback user specified in a Writeback Object node requires Create access on all the target objects and fields selected in the node. For more information, see [Permissions to Work with Data Processing Engine.](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&language=en_US)
3. Enable **Convert RBL Rules into Data Processing Engine Definitions**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_warning.png)
    
    Warning You can convert your RBL rules only one time. After you start the process, you can't stop or undo it. Ensure that the number of active RBL rules that you're trying to convert doesn't exceed your org's limit of active Data Processing Engine definitions.