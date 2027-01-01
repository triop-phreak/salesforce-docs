---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76fd772a88c1683e4517c9a71336bfc5e8294e7e845ff338644e64b6c2f7fc89
title: Enable Tracing and Create Currency Subtypes to Control Liability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_create_currency_subtypes_control_liability.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_create_currency_subtypes_control_liability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6531cff70d3958c84571ce4cbe6bd199359e650a0ca6a34e736518a859c36520
description: After you enable traceability settings, for each currency for which you want to create trace records, enable ledger tracing. If necessary, create currency subtypes to categorize points. Use these subtypes to specify which points are accrued from a transaction or a promotion, define the consumption order for redemptions, and restrict usage based on transaction types.
products:
  - Loyalty Management
release: "264"
---
# Enable Tracing and Create Currency Subtypes to Control Liability

After you enable traceability settings, for each currency for which you want to create trace records, enable ledger tracing. If necessary, create currency subtypes to categorize points. Use these subtypes to specify which points are accrued from a transaction or a promotion, define the consumption order for redemptions, and restrict usage based on transaction types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d36068e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36068e74 ">To enable tracing for a currency and create currency subtypes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36068e74 ">Loyalty Management</td>

          </tr>
        </tbody>
      </table>

## Enable Ledger Tracing

If you have debit ledgers for an active currency for which you want to turn on tracing, create traceability records for all the debit ledgers.

To learn how to validate traceability loyalty ledgers, see [Validate Loyalty Ledger Traceability Records](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_validate_loyalty_ledger_traceability_records.htm&release=264.0.0&type=5 "Use the Validate Loyalty Traceability Ledgers Data Processing Engine template. It validates the Loyalty Ledger Traceability records for each active, fixed-duration, and redeemable currencies in the loyalty program. It calculates member balances and checks for redeemed expired points, mismatched debit and credit points, and overconsumed points.").

1. From the Loyalty Programs tab, select your loyalty program.
2. Click a currency name.
3. Select **Allow Ledger Tracing**.
    
    You can select this option only if traceability is enabled for the associated currency type. See [Enable Traceability Settings](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_enable_traceability_settings.htm&release=264.0.0&type=5 "To link redemption transactions directly to source accrual transactions, turn on traceability for redeemable currencies with the fixed-duration expiration, activity-based expiration, or both."). If you don’t see the field, add it to the Loyalty Program Currency page layout. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

## Create Currency Subtypes

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important When you create a subcurrency, the points that don’t have a subcurrency associated are referred to as Base. Don’t use Base or Any as names for currency subtypes, because these terms are associated with virtual currencies in traceability. All ledgers created before you enable traceability don’t contain a currency subtype value.

For each subcurrency that you want to create, perform these steps.

1. Open a currency record with **Allow Ledger Tracing** enabled.
2. In the Loyalty Program Currency Subtypes related list, click **New**.
3. Enter the values including: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d36068e212-option" id="d36068e216">Cost Per Unit</th>

              <td style="vertical-align:top;" headers="d36068e212-desc d36068e216">The monetary value of each unit of a loyalty program currency subtype, used to
                define program liability. For example, one point can represent a liability of
                $1.00.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d36068e212-option" id="d36068e225">Usage Priority Number</th>

              <td style="vertical-align:top;" headers="d36068e212-desc d36068e225">
                <p>The order in which points are consumed across currency subtypes when
                  multiple subtypes expire on the same date. Points with a lower priority number are
                  consumed first.</p>
                <p>Base points have the least priority. So, if you don’t
                  specify the debit sequence, the points that don’t have a currency subtype are
                  consumed last.</p>
              </td>

            </tr>
          </tbody></table>
4. Save your changes.

After you create currency subtypes, update your process and flow actions to define which currency subtypes are accrued and the currency subtypes can be redeemed. See:

- [Create a Rule](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_process_rule_builder.htm&type=5&language=en_US)
    - Debit Points action
    - Credit Points action
- Invocable actions:
    - [Credit Points](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/loyalty_actions_credit_points.htm)
    - [Debit Points](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/loyalty_actions_debit_points.htm)

To learn how to set up these actions and how they’re processed, see Track Redemptions and Associated Accruals and Examples of How to Set Up Actions and Trace Points.

To learn how currency subtypes are handled during manual point adjustments, see [Adjust Points](https://help.salesforce.com/s/articleView?id=xcloud.adjust_points.htm&release=264.0.0&type=5 "Use Adjust Points to manually adjust member’s credited or debited points. The adjustments happen in real time.").