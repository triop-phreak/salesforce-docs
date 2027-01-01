---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c9f8f12835f5c84fa2bb9c9e30a339b9ec7c4d1ffef7b223788ba990789d5b0
title: Create Compound KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_create_compound_kpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_compound_kpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef1e0633158f84969a3a394776f4f9b1f1856ba0e0ec01e3c5283ec02747656b
description: Group related editable calculated KPIs under a compound KPI so that updating any child KPI automatically recalculates the others, such as linking incremental volume, total volume, and uplift percentage.
products:
  - Consumer Goods
release: "264"
---
# Create Compound KPIs

Group related editable calculated KPIs under a compound KPI so that updating any child KPI automatically recalculates the others, such as linking incremental volume, total volume, and uplift percentage.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104459e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104459e67 ">To create a compound KPI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104459e67 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important The main KPI's formula in a compound KPI must reference at least one KPI outside the compound KPI.

For example, create a compound KPI, Customer Promotion KPI Set, to manage incremental volume, total volume, and uplift %, where total volume is the main compound KPI.

So, when the value of any of these KPIs are changed, the other two are automatically calculated.

1. Create an editable calculated KPI.
    1. From the App Launcher, find and select **KPI Definitions**, and then click **New**.
    2. Select the record type as **Editable Calculated**.
    3. Enter a name and description for the KPI definition.
    4. Enter a name and description for the KPI definition.
    5. Select the appropriate aggregation settings, rounding settings, and storage options settings.
    6. In the Editable KPI Setting, enter the formula to calculate the KPI.
        
        Here’s an example of a formula to calculate Planned Total Volume.
        
        ```javascript
        (PlanEffBaseVolume,ProPlanIncrVolume,ProUpliftPercent,ProPlanIncrRev,BasePrice,ManualInput) => {
        if (ManualInput === undefined) {
        return PlanEffBaseVolume;
        }
        if (ManualInput === 'ProPlanIncrVolume') {
        return PlanEffBaseVolume + ProPlanIncrVolume;
        }
        if (ManualInput === 'ProUpliftPercent') {
        return PlanEffBaseVolume * (1 + (ProUpliftPercent/ 100.0));
        }
        if (ManualInput === 'ProPlanIncrRev') {
        return (BasePrice!=0&&BasePrice!= null) ? (PlanEffBaseVolume+(ProPlanIncrRev/BasePrice)) : null;
        }
        return 0;
        /*Must distribute by baseline to guarantee that the merged values are correct.*/
        }
        ```
    7. Save your changes.
    8. Create other editable KPIs that you want to add to a compound KPI.
2. Create a compound KPI.
    1. From the App Launcher, find and select **KPI Definitions**, and then click **New**.
    2. Select **Compound**.
    3. Enter a name and description for the KPI definition.
    4. Save your changes.
3. Add the compound KPI as the parent for the KPI definitions.
    1. From the App Launcher, find and select **KPI Definitions**, and select a KPI definition.
    2. In the Compound KPI section, select the compound KPI as the parent.
    3. To indicate that the KPI is the main KPI of the parent compound KPI, select **Compound Main**.
        
        One if the KPIs added to the compound KPI must be marked as the main KPI. When you edit the value of a child KPI of a compound KPI, the main KPI is calculated first. The system writes back only the values calculated for the main KPI, and not the edited values of the child KPIs.
4. Add KPI definitions to appropriate KPI sets.
    1. From the App Launcher, find and select **KPI Definitions**, and then select the compound KPI.
    2. Click **New KPI Set KPI Definition**.
    3. Select an editable compound KPI definition.
        
        Ensure that the object scope and time scope are the same for all the editable calculated KPIs added to a compound KPI.
    4. In Sort Order, enter the order in which the KPI appears in the set.
    5. Select the subsets that determine where the KPI definitions are shown.
        
        For example, to show the KPI in the Volume Planning Card (VPC) of a promotion, select VPC.
    6. For KPI sets used in customer business plans (CBP), in Storage Options Subset, specify the writeback subset that the KPI definition belongs to.
        
        Select **Basic** if KPI definitions are promotion independent and are calculated in the first stage of the CBP calculation. Select **Business Plan** for promotion-relevant KPIs that are calculated in the final stage of the CBP. For example, mark Baseline Volume as Basic, and Margin as Business Plan. So, when you update a KPI in the CBP, all KPIs are calculated and updated. Baseline Volume shows the accurate numbers because it’s marked as Basic and the calculations are done in the browser as soon as the updates are made. However, the number shown for Margins isn’t accurate because it’s marked as Business Plan. Click **Save and Calculate** to trigger the promotions is calculated in the CG Processing services, and only when the calculation is complete, the value for Margin is updated in the CBP.
    7. For promotion planning KPI sets, if a KPI is added to the Promotion Scenarios subset, in Sort Subset PSP, enter a number to specify the order in which the KPIs are sorted in the promotion scenarios.
    8. To copy the manual inputs of a promotion when copying the promotion to create promotions, in Manual Input Copy Mode, select **Yes**.

#### See Also

- [Types of KPIs](https://help.salesforce.com/s/articleView?id=ind.concept_create_kpi_definitions.htm&release=264.0.0&type=5 "Define different types of KPIs depending on how you plan to use them. Use KPIs to read stored measures from CG Cloud Processing as input, calculate KPIs with formulas, enter KPI values manually, or use KPIs to validate other KPIs.")