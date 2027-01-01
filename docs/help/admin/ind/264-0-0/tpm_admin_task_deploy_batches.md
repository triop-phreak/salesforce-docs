---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ab803da5252be38d26a57f45a392193b6ea8a5bcf5b38a6993fe0f56eb4c555
title: Deploy Batches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_deploy_batches.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_deploy_batches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b796de30bdeb361b749e509b81970528eab5e64a16af4b1b54a01e7e80f2613d
description: Deploy batch source code in your org.
products:
  - Consumer Goods
release: "264"
---
# Deploy Batches

Deploy batch source code in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

You can deploy these batches:

- Claim Calculation: Schedules all payments for calculation.
- Promotion Sharing: Calculates promotion share using account manager, product manager, and promotion product share relations.

1. From the command prompt, go to **cgcloud\_CGCloudAddons**.
2. To deploy the Payment Calculation folder:
    1. From the command prompt, go to **TPM** | **Batches** | **Payment Calculation**.
    2. Deploy the folder by using this Salesforce CLI command:
        
        ```
        sf project deploy start --source-dir ./force-app/main/default  --target-org <username/alias>
        ```
3. If you use the Promotion Sharing add-on, deploy the Promotion Sharing folder:
    1. From the command prompt, go to **TPM** | **Batches** | **Promotion Sharing**.
    2. Deploy the folder by using this Salesforce CLI command:
        
        ```
        sf project deploy start --source-dir ./force-app/main/default  --target-org <username/alias>
        ```