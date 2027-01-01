---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dd2b027eee5a25e672905652c4d7196c97abd23d6972ffa00f9e91ea85babfc
title: Verify Your Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_verify_bom_aggr_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_verify_bom_aggr_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aee2d2c8f7418cf8fa87e92c91bee026993081b018cf8413ca097ae9e0965f5b
description: After updating the KPI set, verify that component aggregation is active.
products:
  - Consumer Goods
release: "264"
---
# Verify Your Configuration

After updating the KPI set, verify that component aggregation is active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32341e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32341e63 ">To verify the configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32341e63 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Go to the KPI set record that's assigned to the account plan (CBP scope).
2. Open the **Configuration** field on the KPI set record.
3. View the KPI set JSON.
    
    If necessary, export it for inspection.
4. In the JSON, locate the top-level `bomcomponentsrequired` property, and verify that it’s set to `true`.
    
    ```
    {
          "bomcomponentsrequired": true,
          ...
          }
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note The system manages the `bomcomponentsrequired` property internally when you update the configuration. Don't edit the KPI set JSON manually. If the flag doesn't reflect the expected value, review the KPI definitions in the KPI set, and then click **Update Configuration** again.
5. If `bomcomponentsrequired` is `false` or absent, check the Troubleshooting section for possible causes and resolutions.
    
    This indicates that the BOM component aggregation KPI wasn't detected when you updated the configuration.
6. After you verify that `bomcomponentsrequired` is `true`, open or recalculate the CBP.
    
    The BOM component aggregation KPIs now show aggregated values on the standard products.