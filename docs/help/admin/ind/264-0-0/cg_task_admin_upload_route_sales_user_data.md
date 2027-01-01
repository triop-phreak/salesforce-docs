---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c51d9a88867ca10aa90c393a487c3429de892fbbe703b73b3144c966e32f233
title: Upload Route Sales User Persona Static Resource Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_upload_route_sales_user_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_route_sales_user_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30525e36297c7853343f52da325e78d5442e087370fa2032034139a64d65e83f
description: When installing the Consumer Goods Cloud managed packages for the first time, upload retail execution data to Salesforce for a route sales user persona using an Apex class.
products:
  - Consumer Goods
release: "264"
---
# Upload Route Sales User Persona Static Resource Data

When installing the Consumer Goods Cloud managed packages for the first time, upload retail execution data to Salesforce for a route sales user persona using an Apex class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">User Permissions Needed</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To upload route sales user configuration data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Perform these steps only if you’re installing the managed packages for the first time. If you’re upgrading the managed packages, skip these steps and perform the steps in the Static Resources for Upgrade Managed Packages section.

Make sure to upload demo data for Retail Execution before performing these steps.

1. From Setup, in the Quick Find box, find and select **Apex Classes**.
2. Click **Developer Console**.
3. In the developer console, from the Debug menu, select **Open Execute Anonymous**.
4. To upload required and demo data for the route sales user persona in Consumer Goods Cloud, use this Apex code: `cgcloud.PostInstallRoutSlsDemoDataEndPoint.installDemoData();`
5. Click **Execute**.
    
    Salesforce creates a series of jobs. This step uploads required data coupled with demo data and can’t be segregated. For details about the uploaded data, see [Static Resource Files](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources.htm&release=264.0.0&type=5 "After you download and install managed packages, upload multiple files from Static Resources to Salesforce by using dataloader.io.").

To monitor the jobs, from Setup, find and select **Apex Jobs**.