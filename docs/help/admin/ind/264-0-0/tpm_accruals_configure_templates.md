---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f148a597a5f4fc7b4e7f0cc5f137f7d5f78b4ea05db6004a45b2d2341a2a8950
title: Configure Templates for Accruals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accruals_configure_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_configure_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b89e7bc175cf17ac4878b699fe004fe8eebd1f4f63327388ec63df1a6e0d821e
description: Enable accruals in your promotion, tactic, and claim templates so that their associated promotions, tactics, and claims are eligible for accrual calculations.
products:
  - Consumer Goods
release: "264"
---
# Configure Templates for Accruals

Enable accruals in your promotion, tactic, and claim templates so that their associated promotions, tactics, and claims are eligible for accrual calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade
                Promotion Management, Data Cloud, and CRM Analytics are enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123259e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123259e64 ">To configure templates for accruals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123259e64 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Before you configure accrual review phases, install the compatible Trade Promotion Management managed package and Consumer Goods Processing Services updates, and deploy the updated TPM Accruals Data Kit. If you use customized accrual data flows or transforms, incorporate the data kit updates into your customizations. Then complete a baseline full accrual cycle with Accrual Review Phases empty for each participating sales organization.

Running previous flows or installing the package without the updated data kit doesn't retain the approved rule values or the promotion and tactic details required for review phases.

1. To enable accruals and promotion closure for promotions, configure the promotion template that are used to create the promotions.
    1. From the App Launcher, find and select **Promotion Templates**.
    2. Open the promotion template record that you want to configure.
    3. Click **Edit**.
    4. Under Accrual settings, select **Enable Accruals**.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_warning.png)
        
        Warning You can't disable this setting after it's enabled.
    5. To show the Close Promotion button on the Promotions page, select **Enable Promotion Closure**.
        
        Key account managers use the Close Promotion button to close a promotion. Make sure that you select **Enable Accruals** before you can enable this setting.
    6. Enter the auto-close offset.
        
        This value defines the number of months after a promotion enters the Committed phase that it's automatically closed. If you don't set a value, the default offset is 12 months.
    7. Select the Phases Eligible For Accruals.
        
        This multi-select picklist defines which promotion phases are eligible for accruals. This field is mandatory if you select Enable Accruals. The value defaults to Committed.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
        
        Note After the promotion time frame starts, the promotion moves between the phases selected in this field or to a phase selected in Accrual Review Phases. The promotion moves to any other phase only as part of closing it. To close a promotion that's in an accrual review phase, complete the review workflow, restore the original values if changes were rejected, return and save the promotion in a phase selected in Phases Eligible, and then follow the standard close process. See [Close a Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_close_promotion.htm&type=5&language=en_US)
    8. Select Accrual Review Phases.
        
        This field lists the promotion phases where accrual updates wait for approval. Leave it empty to keep the current accrual behavior.
    9. Save your changes.
2. To define specific accrual calculation rules for tactics, configure the tactic templates that are used to create the tactics.
    1. From the App Launcher, find and select **Tactic Templates**.
    2. Open the tactic template record that you want to configure.
    3. Click **Edit**.
    4. Under Accrual Settings, select **Enable Accruals**.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_warning.png)
        
        Warning You can't disable this setting after it's enabled.
    5. Select the Calculation Method.
        
        This picklist defines how the engine calculates accruals. This field is mandatory if you select **Enable Accruals**.
        
        You can select from these options.
        
        - Dynamic: Multiplies the accrual amount by actual daily volume for Rate Per Volume or by daily revenue for Percentage of Revenue.
        - LumpSum (Effective Date): Allocates the entire accrual amount to the start date of the accrual rule measure.
        - LumpSum (Equal Day Distribution): Distributes the accrual amount equally.
    6. Select the Accrual Rule Measure.
        
        This field refers to the KPI definition that defines the rule value for accrual rules. The KPI must be a promotion tactic KPI that writes back values at the product level.
    7. Select the Accrual Input Measure.
        
        This field refers to the KPI definition that specifies the input measure for a dynamic rule. This field is mandatory when the accrual rule type is Dynamic.
    8. Select the Accrual Rule Time Granularity.
        
        This picklist determines if the rule applies to the total time range or a specific period. You can select from these options.
        
        - Total: Uses the total KPI value for the tactic product time frame.
        - Period: Splits the KPI value by week or period.
        
        For examples of how the system distributes accrual amounts based on your selection, see [Example: Accrual Rule Time Granularity](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_rule_time_granularity.htm&release=264.0.0&type=5 "Understand how the system distributes accrual amounts when you select Total or Period as the accrual rule time granularity for a tactic.").
    9. Enter the **Accrual Output Code**.
        
        This text code differentiates accrual output record types within the same sales org, such as display tactics and price reductions.
    10. Select **Use Accrual Output For Fund Liability**
        
        When enabled, liabilities for Tactic Fund and Tactic records are calculated using accrual outputs from Data Cloud instead of planned values.
    11. Select **Check Claim Overspend**.
        
        This setting activates a check to make sure that claim doesn't exceed the fund amount. This check runs only if this setting is also enabled on the claim template.
    12. Enter the Claim Overspend Threshold.
        
        If the overspent check is enabled, this value defines the maximum percentage by which the claim amount can exceed the accrued amount. For example, entering 5% allows claims up to 105% of the accrued value.
    13. To see the liabilities accrued in the Tactic-Fund card of a promotion, select **Use accrual output for fund liabilities**
    14. Save your changes.
3. To enable accruals and overspend checks for payments, configure claim templates for accruals.
    
    The settings on the claim template work with the tactic template to control payment closure.
    
    1. From the App Launcher, find and select **Claim Templates**.
    2. Open the claim template record that you want to configure.
    3. Click **Edit**.
    4. Under Accrual settings, select **Enable Accruals**.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_warning.png)
        
        Warning You can't disable this setting after it's enabled.
    5. Select **Check Claim Overspend**.
        
        This setting activates the overspent check for claims created from this template. The check runs after the engine closes a claim and this setting is enabled on both the claim template and the tactic template.
    6. Save your changes.
4. To capture KPIs in a snapshot file when the engine closes a promotion, configure Promotion Template KPI Definitions.
    
    The snapshot saves the key financial data for a closed promotion.
    
    1. From the App Launcher, find and select **Promotion Templates**.
    2. Open the promotion template record that you want to configure.
    3. Go to the Promotion Template KPI Definitions related list.
    4. Click **New**.
    5. Select the KPI definitions to include in the snapshot.
        
        Make sure that the KPI definition belongs to the KPI Set assigned to the Promotion Template. It must also be writeback enabled and include Product in its storage levels.
    6. Set the Usage to ClosureSnapshot.
        
        Only KPIs with this usage value are included in the closure snapshot file. The file is automatically attached to the promotion record when it's closed.
    7. Save your changes.
    8. Repeat steps d-g for all the KPIs you want to include in the closure snapshot.
        
        You can configure up to 50 KPI definitions with ClosureSnapshot usage per promotion template.
5. Trigger the SF Data Sync for Promotion Template and Tactic Template.