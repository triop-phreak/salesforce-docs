---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77c8fab5ac7ec7bd18067e839ee0023b0e16b281a48690330f5a5ffeb08de240
title: Upload Penny Perfect Pricing Static Resource Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_upload_ppp_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_ppp_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a6a215df4d1455ddb3ccdfe4daad9241accaf8c8d2dcba5a93c7db6dae7860e
description: When installing the Consumer Goods Cloud managed packages for the first time, upload Penny Perfect Pricing-related data to Salesforce using an Apex code.
products:
  - Consumer Goods
release: "264"
---
# Upload Penny Perfect Pricing Static Resource Data

When installing the Consumer Goods Cloud managed packages for the first time, upload Penny Perfect Pricing-related data to Salesforce using an Apex code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Perform these steps only while installing the managed packages for the first time. If you’re upgrading the managed packages, skip these steps and perform the steps in the [Static Resources for Upgrade Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources_upgrade_customer.htm&type=5&language=en_US) section.

1. From Setup, in the Quick Find box, find and select **Apex Classes**.
2. Click **Developer Console**.
3. In the developer console, from the Debug menu, select **Open Execute Anonymous**.
4. To upload the data in Consumer Goods Cloud, use this Apex code:
    
    `cgcloud.PostInstallPPPDemoDataEndPoint.installDemoData();`
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important This step uploads mandatory data coupled with demo data and can’t be segregated. See [Static Resource Files](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources.htm&release=264.0.0&type=5 "After you download and install managed packages, upload multiple files from Static Resources to Salesforce by using dataloader.io.") for details on data uploaded.
5. Click **Execute**.
    
    Salesforce creates a series of jobs. This step uploads required data coupled with demo data and can’t be segregated. For details about the uploaded data, see [Static Resource Files](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources.htm&release=264.0.0&type=5 "After you download and install managed packages, upload multiple files from Static Resources to Salesforce by using dataloader.io.").

To monitor the jobs, from Setup, in the Quick Find box, find and select **Apex Jobs**.