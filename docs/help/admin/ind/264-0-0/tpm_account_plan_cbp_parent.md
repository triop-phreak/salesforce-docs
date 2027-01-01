---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1d9da0e02f70fdb3042ba253b68a4261b4149864ea445b1c1f377a6d0908061
title: Customer Business Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_account_plan_cbp_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_cbp_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67d0be526eaf0e57cc696b36656e13e96f61c6e5e148fb7ebb6a3867a9181eb0
description: To change the editable and editable calculated KPIs in an account plan, a KAM must create a relevant customer business plan (CBP) and change the KPIs in the CBP. The changed KPIs in the CBP then appear in the account plan view.
products:
  - Consumer Goods
release: "264"
---
# Customer Business Plans

To change the editable and editable calculated KPIs in an account plan, a KAM must create a relevant customer business plan (CBP) and change the KPIs in the CBP. The changed KPIs in the CBP then appear in the account plan view.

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

Here are a few differences between an account plan and a CBP.

- You can create a CBP only for a customer-category combination, whereas you can create an account plan view without a customer-category combination.
- You can edit a CBP but not an account plan view.
- The system calculates the CBP first and then the account plan.
- You can create a CBP only for a business year, but the time range for an account plan view can vary from 3 to 18 months.
- You can use more filters in an account plan view than in a CBP.
- You can create multiple views for an account plan, but not for a CBP.
- You can view a CBP in two different layouts: KPI/Product x time and Product x KPI/Time.

You can’t delete a CBP for the current business year. After you delete a CBP, you can't retrieve it from the recycle bin.

- **[Edit Customer Business Plan Page](https://help.salesforce.com/s/articleView?id=ind.tpm_edit_cbp_page.htm&release=264.0.0&type=5)**  
    Show only the fields that key account managers (KAMs) want to see in the Promotions tab. If KAMs aren't using scenario planning, hide the Promotions tab from the Customer Business Plan page.
- **[Create a Customer Business Plan](https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_cbp_create.htm&release=264.0.0&type=5)**  
    Create a Customer Business Plan (CBP) for an account and product category to set the KPIs you want to track for that combination.
- **[Edit a Customer Business Plan](https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_cbp_edit_kpis.htm&release=264.0.0&type=5)**  
    Edit a customer business plan (CBP) to better align your promotions and long-term agreements with your business goals.
- **[Customer Business Plan Scenarios](https://help.salesforce.com/s/articleView?id=ind.tpm_cbp_parent.htm&release=264.0.0&type=5)**  
    When planning for the current or future financial years, create multiple scenarios for evaluation in your customer business plan (CBP). You can exclude promotions from a scenario and manually adjust editable KPIs in the CBP.

#### See Also

- [Read BOM Component Writeback Data into Customer Business Plans](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_bom_compt_aggr_cbp.htm&language=en_US)