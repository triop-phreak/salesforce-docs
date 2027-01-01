---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb2ca34433cea6ac27fd99eb067fa3f4171c44ee05a70317db9a7449c1397d6b
title: Upload Hybrid Persona Static Resource Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_upload_hybrid_user_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_hybrid_user_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b9e4e651ce0832a823c80192ee5549c329ff8b5a9e5e2245d73ec0bcb2a09e6
description: When installing the Consumer Goods Cloud managed packages for the first time, use an Apex class to upload both the retail execution and direct store delivery data to Salesforce for a hybrid user persona.
products:
  - Consumer Goods
release: "264"
---
# Upload Hybrid Persona Static Resource Data

When installing the Consumer Goods Cloud managed packages for the first time, use an Apex class to upload both the retail execution and direct store delivery data to Salesforce for a hybrid user persona.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81415e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81415e58 ">To upload hybrid user configuration data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81415e58 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Perform these steps only when you’re installing the managed packages for the first time. If you’re upgrading the managed packages, skip these steps and perform the steps in the [Static Resources for Upgrade Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources_upgrade_customer.htm&type=5&language=en_US) section.

Upload demo data for Retail Execution and Direct Store Delivery (DSD) before performing these steps.

1. From Setup, in the Quick Find box, find and select **Apex Classes**.
2. Click **Developer Console**.
3. In the developer console, from the Debug menu, select **Open Execute Anonymous**.
4. To upload the data, use this Apex code: `cgcloud.PostInstallHYBRIDDemoDataEndPoint.installDemoData();`.
5. Click **Execute**.
    
    A series of jobs to run are created. This step uploads required data coupled with demo data and can’t be segregated. See [Static Resource Files](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources.htm&release=264.0.0&type=5 "After you download and install managed packages, upload multiple files from Static Resources to Salesforce by using dataloader.io.") for details on the uploaded data.

To monitor the jobs, from Setup, in the Quick Find box, find and select **Apex Jobs**.