---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3678215f20d87eebcb5c300aceddd22598df12705e879be94122129ba64f8b8f
title: Update Tactic Status Picklist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_update_tactic_status_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_update_tactic_status_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbfc64186d41656c757978356f6b33eddb38a79a4df1c6bb06d32976b95e344c
description: To ensure that promotions save successfully in review phases, add or reactivate the Review status on the Tactic object, and include it on the applicable tactic record types.
products:
  - Consumer Goods
release: "264"
---
# Update Tactic Status Picklist

To ensure that promotions save successfully in review phases, add or reactivate the Review status on the Tactic object, and include it on the applicable tactic record types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <p style="margin-bottom:0;"><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
                Management, Data Cloud, and CRM Analytics are enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, open Object Manager, and select **Tactic**.
2. Click **Fields & Relationships**, and then select **Status**.
3. In the Values section, add **Review**, or in **Inactive Values**, click **Activate** next to Review.
    
    Keep the existing values, default value, and picklist restrictions.
4. Click **Record Types**. For each applicable tactic record type, edit **Status**, and move **Review** to the **Selected Values** list.
5. On the Promotion Template, confirm that Accural Review Phases is available and that your required promotion phases are active on the applicable record types.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)
    
    Important Do not add Review as a promotion phase. Review applies only to tactics.