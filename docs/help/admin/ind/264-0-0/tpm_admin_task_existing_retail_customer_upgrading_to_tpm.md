---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 593c2a2995c6758ad0927bc4a22fbf580023d04468f94a05a869124ac14adb9a
title: Existing Retail Customer Upgrading to Trade Promotion Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_existing_retail_customer_upgrading_to_tpm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_existing_retail_customer_upgrading_to_tpm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7cd6ca96f8c4e1677152cf4d43e4512eaa418d532346eb984beca2ee3537635
description: If you have an existing Retail Execution license and are moving to Trade Promotion Management, perform these steps.
products:
  - Consumer Goods
release: "264"
---
# Existing Retail Customer Upgrading to Trade Promotion Management

If you have an existing Retail Execution license and are moving to Trade Promotion Management, perform these steps.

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

1. From the App Launcher, find and select **Processing Services Pairing App**.
2. Click **Add Trade Promotion Management Client**.
    
    The system executes the Post Install Handler, which creates Trade Promotion Management specific records like Color Schema, Batch Process Configuration, and so on. The system also updates Processing Services that the org is now a Trade Promotion Management client.
3. Perform any applicable post-installation steps.