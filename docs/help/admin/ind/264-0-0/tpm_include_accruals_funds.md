---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d489cb8b11db7d63f07cd8cc20e87b7482ac94756b854ddfa90afb7af6ef9a22
title: Include Accruals in Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_include_accruals_funds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_include_accruals_funds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b421a79f27c110db8299a29dc8651d7e88cd8539cbbfc3eeb4f47051ada71ec3
description: Configure tactic templates to see the liabilities accrued in the Tactic Fund card of a promotion.
products:
  - Consumer Goods
release: "264"
---
# Include Accruals in Funds

Configure tactic templates to see the liabilities accrued in the Tactic Fund card of a promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
                Management, Data Cloud, and CRM Analytics are enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115787e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115787e66 ">To configure accruals for sales org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115787e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Deploy the TpmDataObjectDataChgHandler triggers to your org.
    1. In your local copy of the CGCloudAddons, navigate to the /TPM/Accruals/TpmDataobjectDataChgHandler folder.
    2. Run the deployment command.
        
        ```
        sf project deploy start --target-org <your-org-alias>
        ```
        
        The triggers are deployed to your org.
2. From the App Launcher, find and select **Tactic Templates**.
3. Select **Use accrual output for fund liabilities**.
    
    You can see liabilities accrued for each of the tactics in the Funds section of the promotion.
4. Sync Tactic Templates with CG Processing Service (CGPS). See [Sync Data with CG Cloud Processing Services](https://help.salesforce.com/s/articleView?language=en_US&id=ind.tpm_foundation_sync_data_overview.htm&type=5).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If you're using unmanaged permission sets, make sure that you provide permission to SF data sync batch user.