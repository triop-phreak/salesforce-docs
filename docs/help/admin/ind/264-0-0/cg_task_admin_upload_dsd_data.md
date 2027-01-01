---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cd3a039a7c2146b2e46f941b3788b741accf6820ae9b79617dc554cb2c1745d
title: Upload Direct Store Delivery (DSD) Static Resource Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_upload_dsd_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_dsd_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ca94b0c3d7e63df3453be09c5f50c19b60483b8367d361e3229e7a9aa458fcb
description: When installing the Consumer Goods Cloud managed packages for the first time, use an Apex call to upload DSD-related data to Salesforce.
products:
  - Consumer Goods
release: "264"
---
# Upload Direct Store Delivery (DSD) Static Resource Data

When installing the Consumer Goods Cloud managed packages for the first time, use an Apex call to upload DSD-related data to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75408e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75408e60 ">To upload DSD configuration data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75408e60 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Perform these steps only when you’re installing the managed packages for the first time. If you’re upgrading the managed packages, skip these steps and perform the steps in the [Static Resources for Upgrade Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources_upgrade_customer.htm&type=5&language=en_US) section.

You must upload demo data and sync configuration for Retail Execution.

1. From Setup, in the Quick Find box, find and select **Apex Classes**.
2. Click **Developer Console**.
3. In the developer console, from the Debug menu, select **Open Execute Anonymous**.
4. To upload the data, use this Apex code:
    
    `cgcloud.PostInstallDSDDemoDataEndPoint.installDemoData();`
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important This step uploads mandatory data coupled with demo data and can’t be segregated. See [Static Resource Files](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources.htm&release=264.0.0&type=5 "After you download and install managed packages, upload multiple files from Static Resources to Salesforce by using dataloader.io.") for details on the uploaded data.
5. Click **Execute**.
    
    Salesforce creates a series of jobs. This step uploads required data coupled with demo data and can’t be segregated. For details about the uploaded data, see [Static Resource Files](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources.htm&release=264.0.0&type=5 "After you download and install managed packages, upload multiple files from Static Resources to Salesforce by using dataloader.io.").

To monitor the jobs, from Setup, in the Quick Find box, find and select **Apex Jobs**.

#### See Also

- [Upload Static Resource Data for Consumer Goods Cloud Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_run_demo_data_batch_process.htm&release=264.0.0&type=5 "When installing the Consumer Goods Cloud managed packages for the first time, upload data such as system configurations, templates for objects, translations, picklist mappings, synchronization setup, and demo data for retail execution objects, use an Apex code.")