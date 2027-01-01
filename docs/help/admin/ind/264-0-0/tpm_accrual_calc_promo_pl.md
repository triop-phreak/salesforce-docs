---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a095e265a5904f00df3c6eb3197a28ce26ff074e51f2e0effd649fc83621e5ed
title: Show Calculated Accruals in Promotion P&Ls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accrual_calc_promo_pl.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_calc_promo_pl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb0802866c1317302ce39ed3ad545183058cdd316824e9c627ce12ab9ec543c8
description: Show a promotion’s accrued amounts next to its planned spend in the promotion P&L. A Data Cloud Read KPI fetches accrual values from the Accrual Output Decorated data lake object and shows them per tactic, product, and period.
products:
  - Consumer Goods
release: "264"
---
# Show Calculated Accruals in Promotion P&Ls

Show a promotion’s accrued amounts next to its planned spend in the promotion P&L. A Data Cloud Read KPI fetches accrual values from the Accrual Output Decorated data lake object and shows them per tactic, product, and period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited Editions</strong> where Trade Promotion Management, Data Cloud, and CRM Analytics are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d34680e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34680e68 ">To set up Data Cloud Read KPIs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34680e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

- Set up liability accruals and deploy the TPM Accruals Data Kit.
- For the sales organization, select **Enable Accruals**.
- Schedule the accrual process chain. The KPI shows the accruals of the last successful run.
- In the external client app that connects Salesforce to Processing Services, add the `cdp_query_api` scope. See [Set Up Your Org](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_prepare_org.htm&type=5&language=en_US).

1. Create a KPI definition with the **Data Cloud Read** record type. See [Create KPI Definitions](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_definitions.htm&type=5&language=en_US). See [Filter Expressions for Data Cloud Read KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_filter_expression_read_kpi.htm&type=5&language=en_US).
    
    To read only specific rows of the data lake object (DLO), enter a filter expression.
2. Add the KPI definition to a KPI set with the **Promotion** usage.
3. On the KPI set, click **Update Configuration**.
    
    If the data lake object, a filter field, or a filter value isn’t valid, the KPI set isn’t updated and a message starting with Invalid Data Cloud configuration identifies the KPI and the field.
4. Open a promotion that uses the KPI set.
    
    The KPI shows the sum of the accrual values for each tactic, product, and period. The KPI adds accrual values dated outside the tactic timeframe to the first or last period of the tactic.

When you calculate a promotion, the KPI behaves like other read KPIs. For a writeback KPI, it stores values that customer business plans, claims, and funds can use.

Keep these limits in mind when you set up and use Data Cloud Read KPIs:

- A KPI set can contain up to 10 Data Cloud Read KPIs.
- Each promotion returns up to 100,000 result rows.
- The KPI shows values from the last successful accrual run.
- Add the KPI only to a KPI set with the **Promotion** usage.
- Real-time reports, meta exports, and the Integration API show only stored, written-back values. Data Cloud Read KPIs aren’t supported in KPI sets with the **Reporting** usage. To report on calculated accruals, select **Writeback** on the Data Cloud Read KPI. Then add a read KPI on that writeback measure code to the Reporting KPI set, or export the values directly from Data Cloud.

If Data Cloud is unavailable, the promotion P&L and the calculation show this message: Data Cloud KPIs could not be read: … Try again later. Recalculate the promotion when Data Cloud is available. If the process user has no access to Data Cloud, check the pairing and the Data Cloud permissions. Add the `cdp_query_api` scope and the Data Cloud permissions. See [Set Up Your Org](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_prepare_org.htm&type=5&language=en_US). If the message prompts you to republish the KPI set, click **Update Configuration** on the KPI set. This step is required after you redeploy the TPM Accruals Data Kit or change the data lake object.