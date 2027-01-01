---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 925e2da7f18ca2f033fcb8045b12a3a9d114097fee210e4ea9d25ab9451a717f
title: Update the TPM Accruals Data Kit After a Package Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accruals_data_kit_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_data_kit_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1be9e458edcb3130f35848e54a2a11c0396fb884872085852b23ed8ee1ff1b7
description: Update the TPM Accruals Data Kit after a Consumer Goods Cloud package upgrade so Data Cloud picks up new source fields, data streams, and transforms.
products:
  - Consumer Goods
release: "264"
---
# Update the TPM Accruals Data Kit After a Package Upgrade

Update the TPM Accruals Data Kit after a Consumer Goods Cloud package upgrade so Data Cloud picks up new source fields, data streams, and transforms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited Editions</strong> where Trade Promotion Management, Data Cloud, and CRM Analytics are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9925e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9925e68 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9925e68 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9925e68 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9925e68 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Complete a first-time deploy before you use this topic. See [Deploy the TPM Accruals Data Kit](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_deploy_data_kit.htm&type=5&language=en_US).

1. On the Data Cloud Salesforce Connector permission set, add Read access on any fields that the upgrade adds to the source objects.
    
    For claim adjustments in accruals, grant Read access on the **Original Payment** and **Adjustment Type** fields of the Claim object.
2. From Setup, in the Quick Find box, enter Static Resources, and then select **Static Resources**.
3. Select **CGCloudAddons**, and then click **View File** to download the file for the upgraded package.
    
    Unzip the downloaded file.
4. Open the /TPM/Accruals/TPM Accruals Data Kit folder. Find and replace every `__SF_ORG_ID__` placeholder with your 15-digit Salesforce org ID.
5. Deploy the metadata with Salesforce CLI, and then run the Accruals Data Kit deployment script.
    
    For the commands, see [Deploy the TPM Accruals Data Kit](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_deploy_data_kit.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    You can’t add source fields to the data streams of the TPM Accruals Data Kit with Add Source Fields. Deploy the updated data kit instead.
6. In **Local Deployment History**, verify that the deployment status is Successful.
7. In Data Cloud, open the Claim data stream (`Payment__c_Home`). Click **Refresh Now**, select **Full Refresh**, and confirm.
    
    A full refresh populates **Original Payment** and **Adjustment Type** for claims that were already ingested.
8. In Data Cloud Data Explorer, verify that Claim data stream records for adjusted claims show values in **Original Payment** and **Adjustment Type**.