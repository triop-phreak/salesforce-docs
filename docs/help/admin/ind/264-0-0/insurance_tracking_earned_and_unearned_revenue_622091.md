---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2372307e120dafdafab930321590d84e84b891a1d53403b42959277719798d8e
title: Tracking Earned and Unearned Revenue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_tracking_earned_and_unearned_revenue_622091.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_tracking_earned_and_unearned_revenue_622091.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aba51eb6a0332ffb3fbdcb829496ae74531a60ee31d0dfcf5b2868888439553d
description: "You can use Insurance for revenue recognition for insurance policies. Revenue recognition tracks revenue per-policy as follows:"
products:
  - Insurance
release: "264"
---
# Tracking Earned and Unearned Revenue

You can use Insurance for revenue recognition for insurance policies. Revenue recognition tracks revenue per-policy as follows:

- Earned Revenue
    
    The portions of the total policy premium that have been paid to a given date
- Unearned Revenue
    
    The portions of the total policy premium that have not been paid yet

The earned revenue is posted to the carrier's accounting system as revenue on the income statement, and the unearned portion is posted as a deferred revenue on its balance sheet.

For example, an insurance policy you sell has a one-year term with monthly payments. Five months into the policy term, your earned revenue = 5/12 of the total policy premium. Your unearned revenue = 7/12 of the total policy premium, which is subject to modification or cancellation by the policy holder.

## Services

The revenue tracking feature uses the following ApexVlocity Insurance services:

- [InsPolicyRevenueScheduleService:createRevenueSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__createrevenueschedule.htm&release=264.0.0&type=5 "This service creates a monthly revenue schedule for a policy, starting on the effective date of the policy and ending on the expiration date of the policy term.")
- [InsPolicyRevenueScheduleService:modifyRevenueSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule.htm&release=264.0.0&type=5 "This service takes in the modifications done to the policy. Based on the changes to total policy premium and the modification date, it recalculates the revenue schedule to adjust the unpaid monthly premiums (unearned revenue).")
- [InsPolicyRevenueScheduleService:cancelRevenueSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule.htm&release=264.0.0&type=5 "When a policy is canceled, this service adjusts the revenue schedule to calculate revenue until the cancellation date.")

## Adding Revenue Tracking to OmniScripts

You can add revenue tracking to Integration Procedures and OmniScripts.

To create revenue tracking for new policies, follow the steps in [Create Revenue Tracking for a New Policy](https://help.salesforce.com/s/articleView?id=ind.insurance_tracking_earned_and_unearned_revenue_622091.htm&release=264.0.0&type=5 "You can use Insurance for revenue recognition for insurance policies. Revenue recognition tracks revenue per-policy as follows:") in a quote-to-policy OmniScript.

To modify revenue tracking for an updated policy, follow the steps in [Modify Revenue Tracking for an Existing Policy](https://help.salesforce.com/s/articleView?id=ind.insurance_tracking_earned_and_unearned_revenue_622091.htm&release=264.0.0&type=5 "You can use Insurance for revenue recognition for insurance policies. Revenue recognition tracks revenue per-policy as follows:") in the OmniScript you use for policy updates. To cancel revenue tracking for a canceled policy, follow the steps in [Cancel Revenue Tracking for a Canceled Policy](https://help.salesforce.com/s/articleView?id=ind.insurance_tracking_earned_and_unearned_revenue_622091.htm&release=264.0.0&type=5 "You can use Insurance for revenue recognition for insurance policies. Revenue recognition tracks revenue per-policy as follows:") in the OmniScript you use for policy cancellation.

## Create Revenue Tracking for a New Policy

To add revenue tracking to a new insurance policy when it's created:

1. After the Create Policy remote action, add an action that creates a transaction record for the policy.
    
    For example, you can add an Omnistudio Data Mapper Post Action that includes the following fields:
    
    Add back image
2. Add a Remote Action to the OmniScript after the Data Mapper Post Action in step 1.
3. In Remote Class, enter InsPolicyRevenueScheduleService.
4. In Remote Method, enter create.
5. Under Remote Options, enter two new key/value pairs:
    
    1. For the first pair, key = assetId, value = %policyId%.
    2. For the second pair, use a merge field to get the transaction ID created in step 1. For example:
        
        key = transactionId, value = %transactionId\_for\_policy\_creation%
6. (Optional) Under Conditional View, click **Add Condition**. Enter a condition under which you do not want the revenue tracking action to appear in the OmniScript.

## Modify Revenue Tracking for an Existing Policy

To set up Vlocity to modify a revenue schedule, you must do the following:

1. Capture the modification the user made to the policy.
2. Capture the modification amount of the policy premium.
3. Create a modification transaction.
4. Use the modify revenue schedule service to calculate the changes to the revenue schedule.

Here's an example that shows one way to create an OmniScript that modifies the revenue schedule:

1. Create a calculation procedure that takes changes a user to makes to a policy and calculates a modified revenue schedule.
2. Create a Data Mapper Transform to use as a Pre-Transform Data Mapper Interface in the next step.
    
    This Data Mapper Transform must have the following Input JSON Paths and Output JSON Paths:
3. Add a Calculation Action to the OmniScript after the policy update Remote Action.
    
    1. In the Remote Options section, verify that the Remote Class and Remote Method are those you use for calculation procedures. Enter a Configuration Name.
    2. Select the **Include Inputs** checkbox.
    3. In **Pre-Transform Data Mapper Interface**, select the Data Mapper Transform you created in step 2.
    
    ![The GetModifiedRates Calculation Action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/revrec_modifypolicy_calcaction.png)
4. Add a Data Mapper Post Action after the Calculation Action.
    
    1. Verify that the following fields exist for Asset Transaction:
    2. In the Type field, enter a **Default Value** that works across all the policies that will use this Integration Procedure. Use this default value for every policy, don't change or customize it. The value gets taken up by the service in the remote action following this Data Mapper.
        
        For example:
        
        ![The Data Mapper Post Action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/revrecmodify_dataraptorpost_typefield.png)
5. Add a Remote Action after the Data Mapper Post Action.
    
    1. Remote Class = `InsPolicyRevenueScheduleService`
    2. Remote Method = `modify`.
    3. Remote Options include the following key/value pairs:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84716e410">
                      <p style="margin-bottom:0;">Key</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84716e416">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e410 ">
                      <p style="margin-bottom:0;">
                        <code>assetId</code>
                      </p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e416 ">
                      <p style="margin-bottom:0;">
                        <code>%policyId%</code>
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e410 ">
                      <p style="margin-bottom:0;">
                        <code>transactionId</code>
                      </p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e416 ">
                      <p style="margin-bottom:0;">
                        <code>%transactionId_for_policy_modification% </code>
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e410 ">
                      <p style="margin-bottom:0;">
                        <code>effectiveDate</code>
                      </p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e416 ">
                      <p style="margin-bottom:0;">
                        <code>%policy:modificationDate%</code>
                      </p>
                    </td>

                  </tr>
                </tbody>
              </table>

If you plan to add revenue schedule modification to multiple OmniScripts, you can create an Integration Procedure using steps 1-5. You can then add the Integration Procedure to any OmniScript.

## Cancel Revenue Tracking for a Canceled Policy

To set up Vlocity to cancel a revenue schedule, you must do the following:

1. Calculate a refund amount.
2. Create a transaction that captures the cancellation.
3. Set up the cancel revenue schedule service to use the transaction to calculate the cancellation of the revenue schedule.

Here's an example that shows one way to create an OmniScript that cancels a revenue schedule:

1. Create a calculation procedure that takes policy cancellation and calculates a canceled revenue schedule.
2. Create a Data Mapper Transform to use as a Pre-Transform Data Mapper Interface in the next step.
    
    This Data Mapper Transform must have the following Input JSON Paths and Output JSON Paths:
3. Add a Calculation Action to the OmniScript after the policy update Remote Action.
    
    1. In the Remote Options section, verify that the Remote Class and Remote Method are those you use for calculation procedures. Enter a Configuration Name.
    2. Select the **Include Inputs** checkbox.
    3. In **Pre-Transform Data Mapper Interface**, select the Data Mapper Transform you created in step 2.
    
    ![The GetCancellationRates Calculation Action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/revrec_cancelpolicy_calcaction.png)
4. Add a Data Mapper Post Action after the Calculation Action.
    
    1. Verify that the following fields exist for Asset:
    2. Verify that the following fields exist for Asset Transaction:
    3. Enter a formula similar to the following to make the transaction amount captured into a negative amount (refund):
5. Add a Remote Action after the Data Mapper Post Action.
    
    1. Remote Class = `InsPolicyRevenueScheduleService`
    2. Remote Method = `cancel`.
    3. Remote Options include the following key/value pairs:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84716e662">
                      <p style="margin-bottom:0;">Key</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84716e668">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e662 ">
                      <p style="margin-bottom:0;">
                        <code>assetId</code>
                      </p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e668 ">
                      <p style="margin-bottom:0;">
                        <code>%policyId%</code>
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e662 ">
                      <p style="margin-bottom:0;">
                        <code>transactionId</code>
                      </p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e668 ">
                      <p style="margin-bottom:0;">
                        <code>%transactionId_for_policy_cancellation%</code>
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e662 ">
                      <p style="margin-bottom:0;">
                        <code>effectiveDate</code>
                      </p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d84716e668 ">
                      <p style="margin-bottom:0;">
                        <code>%policy:cancellationDate%</code>
                      </p>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Add a Response Action after the Remote Action to echo the policy ID.

If you plan to add revenue schedule cancellation to multiple OmniScripts, you can create an Integration Procedure using steps 1-5. You can then add the Integration Procedure to any OmniScript.

- **[Configuring the Asset Page to Track Revenue](https://help.salesforce.com/s/articleView?id=ind.insurance_configuring_the_asset_page_to_track_revenue_622116.htm&release=264.0.0&type=5)**  
    To see the revenue schedule, with earned and unearned revenue, go to the policy (asset) object for a specific policy.
- **[Revenue Schedule Display Lightning Web Components](https://help.salesforce.com/s/articleView?id=ind.insurance_revenue_schedule_display_lightning_web_components_622377.htm&release=264.0.0&type=5)**  
    You can view the **Revenue Schedule** for a policy on the Policy (Asset) record. The **Revenue Schedule** tab displays two Lightning Web Components (LWC): Vlocity Insurance Revenue Charts and Vlocity Insurance Revenue Schedule.