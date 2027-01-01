---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb050e41382b028f97af73d571a9f55a229f926dbb2e4cc1833f90ba2fe99eec
title: Post Upgrade Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_postupgradesteps_LA.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_postupgradesteps_LA.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90d12c6e7cd6085d993a834d835c66a077505d85308f0eb5defec19a3126f1a5
description: If you’re using the accrual engine with Trade Promotion Management starting Winter ’26, manually configure the page layouts for sales organization and promotion, tactic, and claim templates.
products:
  - Consumer Goods
release: "264"
---
# Post Upgrade Steps

If you’re using the accrual engine with Trade Promotion Management starting Winter ’26, manually configure the page layouts for sales organization and promotion, tactic, and claim templates.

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
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important After you upgrade your org to Winter ’26, accruals-related fields are available in your org. Manually add the fields to your page layouts to make them available to your key account managers.

- **[Update Sales Organization Page Layout](https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_page_layout.htm&release=264.0.0&type=5)**  
    Add the accruals fields to the Sales Organization page layout to enable accrual configuration at the sales org level. Create an Accrual Settings section for better visibility.
- **[Update Promotion Template Page Layout](https://help.salesforce.com/s/articleView?id=ind.tpm_promotion_layout.htm&release=264.0.0&type=5)**  
    Add accrual fields and a related list to the Promotion Template page layout to enable accruals and promotion closure configuration.
- **[Update Tactic Template Page Layout](https://help.salesforce.com/s/articleView?id=ind.tpm_tactic_template_layout.htm&release=264.0.0&type=5)**  
    Add new accrual fields to the Tactic Template page layout to enable accrual calculation rules.
- **[Update Claim Template Page Layout](https://help.salesforce.com/s/articleView?id=ind.tpm_claim_template_layout.htm&release=264.0.0&type=5)**  
    Add new accrual fields to the Claim Template page layout to enable accrual and overspend check configuration for claims.
- **[Update Tactic Status Picklist](https://help.salesforce.com/s/articleView?id=ind.tpm_update_tactic_status_picklist.htm&release=264.0.0&type=5)**  
    To ensure that promotions save successfully in review phases, add or reactivate the Review status on the Tactic object, and include it on the applicable tactic record types.