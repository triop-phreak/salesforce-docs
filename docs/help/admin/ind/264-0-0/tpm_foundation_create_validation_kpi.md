---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa7cbf9e0b7aebe5ff9f5f6a3e4fe740e6ef7339fc55296e63d67d10bcbcac76
title: Create Validation KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_create_validation_kpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_validation_kpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce3693e7233a2d5598b6b172148df12dd0738183bb790e712daa3361851c78db
description: Create validation rules for editable KPIs and editable calculated KPIs.
products:
  - Consumer Goods
release: "264"
---
# Create Validation KPIs

Create validation rules for editable KPIs and editable calculated KPIs.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71606e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71606e64 ">To create a validation KPI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71606e64 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Product Group 1 and Product Group 2 in Validation KPIs are positional levels that depend on your product hierarchy configuration. Product Group 2 is one level above the lowest displayed product and Product Group 1 is two levels above it. These levels shift when you change your product hierarchy depth or the template's Displayed Product Aggregation Levels setting. Because you can't extend the fixed validation level list (Promotion, Tactic, Product, Product Group 1, Product Group 2), verify that your intended hierarchy level aligns with Product Group 1 or Product Group 2. To validate at the desired level, align it with Product Group 1 or Product Group 2, or validate directly at the Product level.

1. From the App Launcher, find and select **KPI Definitions**, and then click **New**.
2. Select **Validation**.
3. Enter a name and description for the KPI definition.
4. To define the purpose of the KPI, select an object scope.
5. To define the relevant period for KPI calculation, select a time scope.
    - Complete: To calculate the KPI for the entire duration.
    - Shipment: To calculate the KPI for the weeks that fall under the promotion or tactic shipment time frame. The option is available only when you select Promotion or Promotion Tactic as the object scope.
    - Instore: To calculate the KPI for the weeks that fall under the promotion or tactic in-store time frame. This option is available only when you select Promotion or Promotion Tactic as the object scope.
    - Order: To calculate the KPI for the weeks that fall under the promotion order time frame. This option is available only when you select Promotion as the object scope.
    - Custom 1 and Custom 2: To calculate the KPI for the weeks custom time frame. This option is available only when you select Promotion or Promotion Tactic as the object scope of the KPI.
6. Select the level that the validation of an editable KPI or editable calculated KPI is run at.
    
    The options available depend on the object scope selected in the KPI definition.
7. In Validation Value Granularity, select whether the validation is run for the entire promotion or only for a week.
8. Enter the formula to validate the KPIs.
    
    For example, `(ProPlanTotalVolume, PlanEffBaseVolume) => {if (ProPlanTotalVolume< PlanEffBaseVolume ){ return CalcErrors.push(ProPlanTotalVolume, PlanEffBaseVolume);}}`
9. Enter the error message that you want to show when the validation is triggered and the CalcErrors.push command is returned.
    
    If you use a custom label for the error message, make sure that the custom label isn’t marked as a Protected Component.
10. Save your changes.