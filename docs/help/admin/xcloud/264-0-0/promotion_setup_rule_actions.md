---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0659bf94b8402133d21362e1343f2ad3f9570ff479b7cdae6af1ecdf9ce96131
title: Loyalty Program Process Rule Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_rule_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce55d8d00ec83a43b76ee3033e58819d3137261045259f31b5814fe422fc924b
description: Trigger a range of actions for transaction journals that are processed by a rule. Depending on the business scenario of the rule, you can either trigger actions independent of any conditions or add actions as child steps of conditions.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Program Process Rule Actions

Trigger a range of actions for transaction journals that are processed by a rule. Depending on the business scenario of the rule, you can either trigger actions independent of any conditions or add actions as child steps of conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

Use actions to:

- Create records in the Loyalty Management app.
- Update records in the Loyalty Management app.
- Retrieve details of existing records in the Loyalty Management app.
- Run processes that the admin has set up.

When adding an action, specify input values that are used to process transaction journals. You can determine the inputs of the actions by the:

- Values that you specify
- Values decided by parameters that you define
- Values provided by the transaction journals that are processed or by their related records

## Assign Parameter Values

You can assign values for one or more parameters that you defined for the process. The values that you assign are considered as the parameter value by the subsequent conditions and actions that use the parameter as an input.

You can use the Assign Parameter Values action multiple times in a rule and assign different values to a parameter. If the action is used twice to assign different values to a parameter, the value specified in the first instance is used by subsequent conditions and actions that are placed before the second instance. All the conditions and actions that are placed after the second instance use the value specified in the second instance of the Assign Parameter Values action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If you want to add the picklist value of a field as the parameter value, manually enter the picklist value.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A program process has a Constant-type parameter. The Assign Parameter Values action is used twice in the rule to specify different values for the parameter. In the first instance, the parameter value is specified as 50 and the parameter is used in a Credit Points action to determine the number of points to credit. In the next instance, the parameter value is specified as 10 and the parameter is used in an Issue Voucher action to determine the face value of the voucher.

## Credit Points

Use this action to credit points to the loyalty program member who is associated with the transaction journal that's processed. In the action, provide these input values:

- Select the type of currency for which you want to credit points.
- Decide the number of points that you want to credit by:
    - Entering a number
    - Selecting a parameter
    - Creating a formula

You can specify these optional values:

- The ID or information about a record for which the points are credited.
    
    For example, a redeemed voucher for which the member is credited points.
- The expiration date of the points that are credited.
    
    An expiration date can only be specified for fixed-type currencies. If you specify an expiration date, it overwrites the expiration date that's automatically calculated based on the currency's expiration period.
- A note that's added to the Loyalty Ledger record that credits the points to the member.
- Use a parameter to store the number of points that are credited to the member. You can use this value in subsequent conditions or actions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A rule has three Credit Points actions, and each of them are child steps of conditions. The first action credits points that are worth 15% of the transaction amount to members of the Platinum tier. The second action credits points that are worth 10% of the transaction amount to members of the Gold tier. And the last action credits points that are worth 5% of the transaction amount to members of the Silver tier.

## Debit Points

Use this action to debit points from the points balance of the loyalty program member who is associated with the transaction journal that's processed. In the action, provide these input values:

- Select the type of currency for which you want to debit points.
- If the currency has subtypes, specify the subtype sequence in which to debit points. You can specify subtype sequence in these ways:
    - Fixed list: Select and arrange subtypes manually.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
        
        Note You can select a Fixed list only when the currency type is fixed.
    - Dynamic list from a resource: Select a loyalty program process parameter, an sObject parameter, or record field containing a comma-separated list of subcurrency names in debit order. In the resource, use Base for the base currency and Any for any remaining subcurrencies. For example, SubCrcy1,Base,SubCrcy2,Any.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
        
        Note You can select subtypes and specify debit sequence only for currencies that have tracing enabled and subtypes defined. See [Points Accounting with Traceability and Currency Subtypes](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_points_accounting_traceability.htm&release=264.0.0&type=5 "To manage liability for redeemable points across partners and promotions, automatically link redemption transactions to source accrual transactions by using traceability. After you turn on traceability, use subtypes to define how different types of points are accrued and redeemed, and the order in which they’re redeemed. Track the link between redemption transactions and source accrual transactions by using Traceability Loyalty Ledger records.").
- Decide the number of points that you want to debit by:
    - Entering a number
    - Selecting a parameter
    - Creating a formula

You can specify these optional values:

- The ID or information about a record for which points are being credited.
    
    For example, the order line for which points are being debited.
- A note that's added to the Loyalty Ledger record that debits the points from the member's points balance.
- Use a parameter to store the number of points that’s debited from the member's points balance. You can use this value in subsequent conditions or actions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example In a loyalty program, members can redeem 10 points for $1. The Debit Points action is used in a rule that processes Redemption-type transaction journals. In the action, this formula is used to determine the points that are to be debited for the transaction: {!TransactionJournal.TransactionAmount} \* 10.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

A company runs a loyalty program with two partners, Cumulus and Northwind. Each partner has a currency subtype with the same name as the partner. When a member makes a purchase with a partner, the company wants to redeem that partner's points first and then use any other points.

To do this, the admin creates a loyalty program process parameter that uses a formula to extract the partner name from the transaction journal and build the debit sequence. The formula is: `{!TransactionJournal.Partner.Name} + ",Any"`

For Cumulus, the formula returns Cumulus,Any.

![A New Loyalty Program Process Parameter window showing the PartnerDebitSequence text formula parameter settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/loyalty_process_param_example1.jpg)

In the Debit Points action, the admin sets Sequence Type to Dynamic list from a resource and selects the parameter in Resource.

To learn how subtype debit sequence works, see [How Currency Subtypes Are Debited](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_currency_subtype_debit_sequences.htm&release=264.0.0&type=5 "Use the Debit Points action in a loyalty program process or flow to debit member points. To process redemption transactions, define the sequence in which currency subtypes are used.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

A company creates a currency subtype for each month of the year: JanuaryPoints, FebruaryPoints, MarchPoints, and so on. Members can use the points in a monthly subtype only during that month. If a member uses all the points for the current month, the company wants to debit the rest from the Base currency.

To do this, the admin creates a loyalty program process parameter. The parameter uses a formula to resolve the name of the current month's subtype and add Base to the end of the sequence. The formula is:

```
CASE(
  MONTH(DATEVALUE({!TransactionJournal.ActivityDate})),
  1, "JanuaryPoints,Base",
  2, "FebruaryPoints,Base",
  3, "MarchPoints,Base",
  4, "AprilPoints,Base",
  5, "MayPoints,Base",
  6, "JunePoints,Base",
  7, "JulyPoints,Base",
  8, "AugustPoints,Base",
  9, "SeptemberPoints,Base",
  10, "OctoberPoints,Base",
  11, "NovemberPoints,Base",
  12, "DecemberPoints,Base",
  ""
)
```

For example, in January, the parameter resolves to JanuaryPoints,Base. In February, it resolves to FebruaryPoints,Base.

In the Debit Points action, the admin sets Sequence Type to Dynamic list from a resource and selects the parameter in Resource.

To learn how subtype debit sequence works, see [How Currency Subtypes Are Debited](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_currency_subtype_debit_sequences.htm&release=264.0.0&type=5 "Use the Debit Points action in a loyalty program process or flow to debit member points. To process redemption transactions, define the sequence in which currency subtypes are used.").

## Issue Voucher

Use the Issue Voucher action to issue a voucher to the loyalty program member who is associated with the transaction journal. Select an existing Voucher Definition record that's used to issue the voucher. Enter a voucher code, or use a parameter or formula to generate unique voucher codes for each voucher being issued.

The effective data, expiration date, and the value of the voucher is automatically populated from the selected voucher definition. You can overwrite these values by either entering a value or using a parameter or formula. If you don't specify an effective date, the vouchers issued by the action automatically inherits the org's current date or the voucher definition's effective date as the effective date. Between the org's current date and the voucher definition's effective date, the voucher inherits the date that is later.

You can also add notes for the issued voucher. The notes are added to the Reason field of the issued voucher's record.

From the output parameters of the action, you can get the code of the issued voucher.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A loyalty program has a business scenario where a 10% discount voucher is to be issued whenever the transaction amount is $50 or more. The Issue Voucher action is used as a child step of a condition. The condition verifies whether the transaction is worth $50. And the Issue Voucher action issues a voucher that allows members to get a 10% discount whenever they redeem the voucher.

## Redeem Voucher

Use the action to redeem the vouchers that members have used for their purchase. In the action, you can specify the code or the number of the voucher that has to be redeemed. If each issued voucher has a unique code, you can specify the voucher code. If multiple vouchers have the same code, use the voucher number to identify the voucher to redeem. For fixed value vouchers, you can specify the amount that the member has redeemed. If your org has multiple currencies activated, you can specify the currency that the member has redeemed the amount in.

If you redeem a partially redeemable fixed value voucher, get the details of the amount remaining and the currency of the remaining amount from the action’s output parameters.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example The program manager of the Cloud Kicks Inner Circle loyalty program has set up a rule to redeem the vouchers associated with transaction journals. In the Redeem Voucher action, the Voucher Code field of the transaction journals provides the voucher code. For fixed value vouchers, the Transaction Amount field of the transaction journals provides the amount redeemed by members.

## Change Member Tier

Use this action to change the tier of members. Decide which tier members must be assigned by either selecting a tier or using a resource. You can also add the reason why a member’s tier is changed. In the output parameters, you can specify if the member’s updated tier is applicable for a specific period.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example This action is used in a rule that credits qualifying points to members. After qualifying points are credited to members, the rule checks if the member is eligible for a higher tier and action upgrades the member to the applicable tier.

## Create or Update Records

Use this action to create or update records in your org. Select whether you want to create or update records and then select the object for which you want to create or update records. After you select the object, you can specify the field values that are used to create or update the records. The action also allows you to store the ID of record that created or updated as an output parameter.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A process is used to add members to a loyalty program. In the process, a rule is used to create Loyalty Program Member records for members who join the loyalty program. If the member is new to the company, the action is also used to create a Contact record for the member.

## Increase Usage for Cumulative Promotion

Use this action to increase a member's usage toward reaching the target usage of the Cumulative type promotion that's associated with the rule. The specified value is added to the member's completed usage, and automatically updates the member's completion percentage toward reaching the promotion's target usage.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A member has to complete three transactions within January 2022 to achieve a cumulative promotion. A condition verifies whether the transaction journal was created between January 1 and January 31. If the transaction matches the condition's filter criteria, the member's cumulative promotion usage increases by 1. If a member's current usage is 1, then after the transaction journal is processed, the member's completed usage is updated to 2.

## Update Usage for Cumulative Promotion

Use this action to update a member's usage toward reaching the target usage of the Cumulative type promotion that's associated with the rule. The specified value overwrites the current value of the member's completed usage. The action also automatically updates the member's completion percentage based on the specified value.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example This action is used in a rule that processes transactions for a cumulative promotion that issues a voucher to the member on achieving the promotion's target. After the voucher is issued to the member, the member's usage toward achieving the promotion is set as zero.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important This Increase Usage for Cumulative Promotion and the Update Usage for Cumulative Promotion are only available when the rule is associated with a Cumulative type promotion.

## Get Member's Tier

Use this action to retrieve the name of the current tier of the member who is associated with the transaction journal being processed. Select the active tier group for which the action is to retrieve the member's current tier. To store the output of the action, select a parameter of the type Variable and of the data type Text.

After you fetch the member's current tier, use this information in subsequent conditions or actions to process the transaction journal.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example In a rule, members are to be credited points or issued vouchers based on their current tier. The Get Member's Tier action is used as the first step in the rule. The subsequent conditions verify whether the member belongs to a particular tier. The Credit Points action and the Issue Voucher action that are associated with the conditions credit points and issue vouchers based on the member's tier.

## Get Member's Points Balance

Use this action to retrieve the latest points balance and escrow points balance of the member. Select the currency for which you want to fetch the member's points balances. To store the outputs of the action, select two parameters. The action provides the member's points balance and escrow points balance as the outputs.

After you get the points balances of the members, use the information in subsequent conditions and actions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example In a rule that debits points from members for Redemption-type transactions, the Get Member's Points Balance is used as the first step. Next, a condition uses the points balance that the Get Member's Points Balance action provides to verify whether the member has sufficient points balance. Then, the Debit Points action is used to debit points from the member's points balance.

## Get Member Promotions

Use this action to get members’ promotions. You can choose to get promotions that members are already enrolled in to, promotions that members can enroll in to, and ineligible promotions. You can also choose to get all promotion of the member including member’s eligible and ineligible promotions.

The action only lists promotions that are associated with segments whose activation’s last publish status is Success and whose last publish date is closest to the segment’s last processed date. The action ignores promotions associated with segments whose last publish status isn’t Success.

## Update Current Value for the Member Attribute

Use this action to update a member's progress for an engagement attribute. In the action, provide these inputs:

- Select the engagement attribute that you want to update.
- Select whether you want to increase, decrease, or overwrite the current value.
- Enter the value by which you want to either increase, decrease, or overwrite the current value.

After updating the member’s values for the selected engagement attribute, the action provides a list of outputs, including:

- The engagement attribute's updated value
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)
    
    Important When an engagement attribute meets its target, the member's attribute value resets to 0 and the excess is discarded. For example, if the PurchaseAmount target is $1,000 and a transaction pushes the total to $1,500, the value resets to 0 and the remaining $500 isn't carried over.
- The engagement attribute’s target value
- An indicator showing whether the target is reached

All output values are from the current process run and reflect the state after the action runs. You can store the output values in parameters and then use the values in subsequent steps.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip To use conditions that depend on whether a member achieved an engagement attribute target, store the Target Value Achieved value in a Boolean parameter.

When you submit multiple transaction journals in a single API request or batch:

- The loyalty process rule processes them in sequence to save changes from each transaction. For example, if the TransactionCount engagement attribute is 5 and three transaction journals are processed together, each journal increments the count by 1, resulting in a final attribute value of 8.
- The system evaluates the milestone target only once. Transactions within the same batch don't individually trigger milestone completion. To ensure that each transaction is evaluated against the milestone target, process them in separate batches.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example Let's say that you want to create a rule that credits points to members who complete 10 purchases. First, create a PurchaseCount engagement attribute and set its target value to 10. Next, use this action to increment the PurchaseCount engagement attribute by 1 for each transaction. Then, after the action, add a condition that checks whether the TargetValueAchieved output parameter is true before the Credit Points action.

## Get a Member's Attribute Values

Use this action to get the details of the Loyalty Program Member Attribute Value record that represents the current period of the engagement attribute that you select. In the action, select the engagement attribute for which you want to fetch the member's current period details. The action provides a list of outputs that contain the member's current period values for the engagement attribute. You can use these values for other processes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example In a rule that encourages members to increase engagement with the loyalty program, check which engagement attribute's target that the member is close to achieving and then send a reminder email.

## Assign Badges to Members

In a loyalty program process rule, use the Assign Badge to Member action to assign badges to members. The action assigns the badge to a member for whom the rule’s related loyalty program process is run. If the process is run to credit points to a member, the badge is assigned to the member to whom points are credited. In the action, you provide values for these inputs:

- Select the badge that's assigned to the member.
- Select Active as the status of the member’s badge.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)
    
    Tip To expire member badges that have passed the validity end date, admins can create and run a Data Processing Engine definition.
- Enter an end date when the badge is no longer assigned to the member.
    
    If you don’t enter a date, the validity end date is automatically calculated based on the badge’s validity defined in the Loyalty Program Badge record.
- Specify the reason for assigning the badge to the member.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example The Cloud Kicks Inner Circle loyalty program is running a cumulative promotion that assigns the Top Shopper badge to members who cross over US$1,000 in purchases in a month. The rule associated with the promotion updates the member’s usage towards the cumulative promotion. Next, a condition checks whether the member’s usage has crossed US$1,000. The Assign Badge to Member action is used as a child step on the condition. The Top Shopper badge is assigned to a member if the member’s promotion usage matches the condition’s criteria.

## Check Member Badge Assignment

Use the action to check whether a badge is assigned to a member for whom the rule’s related loyalty program process is run. In a rule, use the action to verify whether the member is assigned a badge already to ensure that the badge isn’t assigned to the member multiple times. If the badge is associated with a reward, you can check whether the member is assigned the badge and then reward the member. In the action, you provide these inputs:

- Select the badge that you want to assign to check if the member is already assigned the badge.
- Select whether to check if the member’s badge is active or expired.

The action provides these outputs:

- Indicates whether the badge is assigned to the member. You can store this output in a Boolean data type parameter.
- Provides the validity end date of the member badge. You can store this output in a Date data type parameter.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example As part of a promotion, members who post on social media about a loyalty program are assigned the Social Media Star badge. The loyalty program manager has to ensure that members who post more than one time aren’t assigned the badge multiple times. In the rule that assigns the badge to the member, the loyalty program manager adds the Check Member Badge Assignment action. Then, a condition checks if the output of the action has specified that the member isn’t assigned the badge. The Assign Badge to Member action is added as a child step of the condition to assign the badge to members when the condition’s criteria is met.

## Get Outputs from a Decision Table

Use this action to run a standard type decision table that has been set up by the admin for a Loyalty Management process. Select the decision table that is to be run, and then enter values for the input fields of the decision table. You can either enter a value, use a parameter, or create a formula to provide a value for the decision table's input fields. The decision table evaluates the input that you provided based on its business rules, and then provides the outcome.

If the selected decision table contains a dataset link, you can select the dataset link. If you select a dataset link, provide values for the input fields of the dataset link instead of the input fields of the decision table.

Decision tables provide these outputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74519e576">Output</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74519e579">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74519e582">Store In</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d74519e576 ">Outcome Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74519e579 ">Indicates whether single or multiple outcomes have been provided.</td>

            <td data-label="Store In" class="slds-cell-wrap" style="vertical-align:top;" headers="d74519e582 ">Text data type parameter</td>

          </tr>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d74519e576 ">Single Outcome</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74519e579 ">Outcome that the decision table provides.</td>

            <td data-label="Store In" class="slds-cell-wrap" style="vertical-align:top;" headers="d74519e582 ">
              <p>Sobject data type parameter</p>
              <p style="margin-bottom:0;">You must select the source object of the decision
                table as the parameter's object. When you add the parameter in the Single Outcome
                field, ensure that you only select object and not one of its fields.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note Promotion Setup doesn’t support outcome lists. Admins must set up decision tables to provide only a single outcome.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example The admin has created a decision table that evaluates the associated product and the amount of the transaction to decide the number of points to redeem for the transaction. In the input fields of the decision table, these parameters are mapped to provide input values:

- A parameter that stores the product that’s associated with the transaction journal.
- A parameter that stores the transaction amount field of the transaction journal.

The decision table provides a single output: the number of points to redeem. This output is used as the value for the Points to Debit field of the subsequent Debit Points action.

## Run Program Process

Use this action to run another loyalty program process. Select the process, and then enter values for the input and output parameters of the process. You can either enter a value, use a parameter, or create a formula to provide a value for the input parameters. For parameters that are both input and output parameters, either provide the value using a resource or a parameter. The values that you specify for the parameters are used to run the rules in the selected process.

Here's the list of scenarios for which you can use the Run Program Process action:

 
| Use Case | Example |
| --- | --- |
| Run a Transaction Journal type process from a rule in Tier Processing type process | A Tier Processing type process is used to change the tier of members and the rule in the process runs a Transaction Journal type process that credits points to members whose tier has changed. |
| Run a Transaction Journal type process from a rule in another Transaction Journal type process | A Transaction Journal type process is used to credit non-qualifying points to members and the rule in the process runs a Transaction Journal type process that credits qualifying points to members |
| Run a Tier Processing type process from a rule in a Transaction Journal type process | A Transaction Journal type process is used to credit points to members and the rule in the process runs a Tier Processing type process to upgrade the tier of members who are eligible for a tier change. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A loyalty program manager wants to upgrade members to the next tier as soon as they’re eligible. In this case, a process with a single rule is to used to credit points to members and to check if the members’ updated points balance makes them eligible for the next tier. The Run Program Process action is used to run a process that changes the tier of eligible members.

## Run a Flow

Use this action to run a Loyalty Management Flow type flow that has been created by your admin. Select the flow, and then enter the values for the input fields that the admin has defined.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important Users must be assigned the Run Flows permission to configure the Run a Flow action.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example The admin has created a flow that sends an email to the member with their updated points balance after points have been credited to the member. The Run a Flow action is used as a child action of the Credit Points action. The flow that’s set up by the admin is selected to send emails to members about their updated points balances. The flow emails the credited points and the updated points balance to the members.

## Get Member Partner Linkage Status

Use this action to retrieve the active linkage details for the member associated with the transaction that’s processed. This action gets data in-memory during real-time or batch processing to ensure efficient rule execution for transaction and tier processing.

When the system processes a partner transaction, use this action to verify whether the member has an active link to their partner account. After you retrieve the member's linkage status, use this information in subsequent conditions and actions to apply transactional benefits, such as points or vouchers.

![Create process rule using the Get Member Partner Linkage Status action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/loyalty_partner_link_status.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example Coral Cloud Resorts offers a membership tier upgrade to members who accumulate 200 points and maintain an active link with their travel partner, Ursa Major. Sarah, a Silver tier member, has earned over 200 points. When Sarah initiates the link between her Coral Cloud membership and her Ursa Major account, Loyalty Management uses the Get Member Partner Linkage Status action to verify her eligibility for the upgrade. By using the Member ID and Partner Program ID, the action retrieves linkage data to confirm an Active status. Once the rule confirms the accounts are linked, it triggers a Change Tier action to upgrade Sarah to the Gold tier.

The Get Member Partner Linkage Status action supports custom parameters. You can create and store custom parameters in the Loyalty Program Member Linked Partner object. Provide custom fields as input values to meet specific business requirements. Since a partner can maintain multiple linkages with a single loyalty membership, you can configure unique rewards based on specific linked products.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example FintechFlow Bank offers three distinct credit card types: Emerald, Sapphire, and Diamond. A loyalty program manager adds Card Type as a custom input field. When a user makes a transaction, the Get Member Partner Linkage Status action first verifies if the member's loyalty program is linked to these defined card types from FintechFlow Bank. After confirming an active linkage, the rule checks which card was used and specifically, it credits 2x points for transactions made with the Emerald card, while awarding 4x points for the Sapphire card and 8x points for the Diamond card.

- **[Loyalty Management Flow Type](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_actions_flow_type.htm&release=264.0.0&type=5)**  
    To create flows that the Run a Flow action triggers, use the Loyalty Management Flow type in the Flow Builder. You can use a restricted number of elements in flows of the type Loyalty Management Flow.
- **[Dynamic Parameters for Loyalty Actions](https://help.salesforce.com/s/articleView?id=xcloud.dynamic_parameters_for_loyalty_actions.htm&release=264.0.0&type=5)**  
    When you define an action in the Promotion Setup rules for a loyalty program process, you can create process parameters to pass the input values either dynamically or by selecting inputs from a fixed set.