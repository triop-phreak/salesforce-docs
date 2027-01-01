---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05202f19cf9aed1f6f7620b5ab867be4f534958a3e0e862d6213940837de4321
title: APIs for Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1b6b50e6073cd565a86216abf0c4d9da07e179ecc6fc58b0f02a5a3bc02d403
description: Enhance your insurance claims management with APIs. These APIs integrate seamlessly with Omniscripts to help you efficiently manage claim data.
products:
  - Insurance
release: "264"
---
# APIs for Insurance Claims Management

Enhance your insurance claims management with APIs. These APIs integrate seamlessly with Omniscripts to help you efficiently manage claim data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

- [Create Policy Limits API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Create Claim API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Update Claim API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Get Claim API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Verify Claim Coverage API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Open Claim Coverage API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Update Claim Coverage API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Field Set Fields API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Get Current Standings API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Calculate Adjustments API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Process Policy Limits API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Create Claim Coverage Payment Detail API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Cancel Claim Coverage Payment Detail API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Delete Claim Coverage Payment Detail API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Pay Claim Coverage Payment Detail API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Bulk Pay Claim Coverage Payment Details API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Pay Ex Gratia API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)
- [Check Financial Authority API](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_api.htm&release=264.0.0&type=5)

## Create Policy Limits API

Use the Create Policy Limits API to define the terms of consumption and track the consumption of each attribute at the policy or policy coverage level by setting policy limits for a specific duration. These limits data is stored in the Product Attribute Scope entity and are mapped to the overridden inherited attributes (Product Attribute Definition) from the product. This mapping is configured at design time in the user interface and stored in the Product Attribute Mapped Scope object, which serves as a junction object between Product Attribute Definition and Product Attribute Scope. A policy created from this product can use this design setup for claims processing.

Tracking the consumption of different limits is managed by two runtime objects. The Insurance Policy Limit entity is a runtime instantiation of the trackable policy consumption limit, such as deductibles, limits, and copays for the policy and its coverages. The Insurance Policy Limit Tracking object stores all the consumption data for an Insurance Policy Limit.

The Create Policy Limits API accepts the policy version ID or an optional request payload containing a list of scopes and outputs the policy limit IDs. Generate the limits when creating the policy, before claim creation, or before running the Get Current Standings API. This step is a prerequisite for claims creation and is recommended to be done during the setup process.

Let’s look at an example for terms of consumption. A policyholder has a health insurance policy that includes dental coverage with a copay of $100. By running the Generate Policy Limits API, you can set a policy limit for this copay attribute with the scope defined as claim. This defines the term for consumption. This means that for each claim made under the dental coverage, the policyholder must pay $100 out of pocket. If the policyholder files a claim for $500, $100 is deducted, and the policyholder receives $400.

Let’s now consider another example where the consumption of the attribute is tracked. The policy holder has an auto insurance policy with a deductible attribute of $1000 configured at the policy root level. By running the Generate Policy Limits API, you can set a policy limit for this deductible attribute with the scope defined as policy. This means that the $1,000 deductible can be applied to one or more claims made under this policy. Each claim's deductible consumption is tracked to ensure accurate adjustments for future claims. If the policyholder files a claim for $500, the entire amount is adjusted and deducted from the deductible, resulting in no payout to the policyholder. The $500 is subtracted from the $1,000 deductible, leaving $500 remaining. When the policyholder files a second claim for $800, the remaining $500 deductible is applied, and the policyholder receives $300 from the insurer. The consumption of the $1,000 deductible across both claims is tracked to ensure the correct adjustment for future claims.

## Create Claim API

When a customer or insurance rep initiates the First Notice of Loss (FNOL) Claims process, they use the Create Claim API to generate the claim. The API takes the details provided in the input JSON to create a claim, accommodating optional and additional fields. It validates the data, creates the context, and executes the product configuration rules. The API returns either the new claim ID or an error response in the output JSON when any errors occur.

## Update Claim API

The Update Claim API enhances the claims process by enabling claimants to easily add or modify information for an existing claim. This ensures all necessary details are captured, improving accuracy and reducing errors. It streamlines workflows for claim adjusters, leading to faster resolution times and better decision-making. The Update Claim API updates an existing claim and its related claim items and claim participants by using the details provided in the input JSON. The input JSON can include additional fields. The API validates the data, creates the context, and executes the product configuration rules.

## Get Claim API

The Get Claim API offers comprehensive visibility into a claim by enabling users to access detailed information about the claim, including associated items, participants, and any relevant updates.

## Verify Claim Coverage API

The Verify Claim Coverage API validates whether a given policy coverage is applicable on a specified Loss Date (the date of the incident) under a specified insurance policy. In addition, it verifies that the specified policy coverage applies to the provided insured asset or participant. This API plays a crucial role in claim intake and processing, making sure that only valid coverages are considered for claims. By verifying eligibility before initiating the claim process, it helps avoid downstream issues and improves accuracy in determining claim validity. This also reduces the risk of processing claims against inactive or nonapplicable coverages, as well as assets or participants without valid coverage. The API performs checks to ensure coverage validity. It confirms that the insurance policy was active on the date of loss. It also checks that the specified policy coverage belongs to the same policy and was active on the date of loss.

## Open Claim Coverage API

Claim coverages are opened at the end of the First Notice of Loss (FNOL) flow, making sure that all relevant coverages are initiated based on initial information. For example, in a car accident involving two vehicles, both Collision and Property Damage coverages can automatically be initiated. In addition, claim adjusters can open coverages on existing claims as required. The Open Claim Coverage API uses the details of the input JSON, which includes the claim participant ID, claim item ID, the loss reserve amount, and expense reserve amount. It validates the data and creates the corresponding Claim Coverage, Claim Coverage Reserve Detail, and Claim Coverage Reserve Adjustments records.

## Update Claim Coverage API

The Update Claim Coverage API uses the details of the input JSON, which includes the loss reserve amount and expense reserve amount to update a claim coverage. It validates the data and updates the corresponding Claim Coverage, Claim Coverage Reserve Detail, and Claim Coverage Reserve Adjustments records.

## Field Set Fields API

The Field Set Fields API retrieves the complete set of fields that’s associated with a specific field set ID and the corresponding object name. By enabling dynamic retrieval and display of the appropriate fields based on the field set configuration, this API makes sure that the LWC component is always up-to-date with the latest data structure.

## Get Current Standings API

The Get Current Standings API provides real-time visibility into policy limit consumption, helping claim adjusters make accurate, compliant, and faster claim decisions while staying within coverage limits and financial controls. It calculates the consumption for various policy limits and applies the scopes for the defined duration: policy term, lifetime, calendar year, or a custom override date.

The Get Current Standings API is invoked internally during operations such as adding, editing, or deleting loss items in a claim coverage payment detail record. It's also triggered before payments, during the calculation of adjustments, and when reporting data on the financial dashboard. The API reports consumptions based on the scope, duration, attribute category, participant, and asset. It conducts basic validations and retrieves standings for input parameters such as policy ID, policy coverage ID, claim coverage, claim, policy participant, or policy asset. It calculates consumption, tracks usage, and determines the remaining amounts. Pending payments, representing the total value of loss items yet to be paid, are displayed for reporting purposes on the financial dashboard. The API also monitors the consumption of sublimits. The response from the API includes key financial metrics that are consumed by downstream APIs.

When hierarchical limit consumption is enabled for a root product, the API enriches each standing node with the parent policy coverage ID and returns limits from the child coverage through all ancestor coverages. See [Hierarchical Limit Processing for Child Policy Coverages](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_coverage_hierarchy.htm&release=264.0.0&type=5 "Policy coverages use parent-child relationships to cap the overall exposure for a group of child coverages that have their own terms or limits. With hierarchical limit processing, limit consumption for a claim payment on a child coverage causes an identical deduction from the parent and higher-level coverage limits. The hierarchical consumption keeps the aggregate caps accurate at every level without manual tracking.").

## Calculate Adjustments API

The Calculate Adjustments API calculates the adjusted amount at runtime by applying necessary deductions based on the attribute category, attribute scope, and duration type. It also considers previous consumptions of the policy. The input parameters for this API are the claimed amount, claim ID, and claim coverage ID. The API also accepts an optional additional fields parameter. When you configure a CCPD field set for a coverage, the additional fields parameter contains a JSON object that has contextual field-value pairs from the field set. The API passes the additional fields to the Expression Set or Integration Procedure that you configured for calculating adjusted amounts. The API invokes the Get Current Standings API to retrieve the current consumption of the policy limits and then computes the adjusted amount.

The API response includes:

- The adjusted amount and the reason for the adjustment
- Insurance policy limit tracking (IPLT) and claim coverage payment adjustment (CCPA) data that's persisted by the consuming APIs.

The IPLT and CCPA records are consumed by the create CCPD API to create payment detail records.

When hierarchical limit consumption is enabled, the API evaluates limits at the child coverage level and across all coverages in the direct hierarchy for capping. See [Hierarchical Limit Processing for Child Policy Coverages](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_coverage_hierarchy.htm&release=264.0.0&type=5 "Policy coverages use parent-child relationships to cap the overall exposure for a group of child coverages that have their own terms or limits. With hierarchical limit processing, limit consumption for a claim payment on a child coverage causes an identical deduction from the parent and higher-level coverage limits. The hierarchical consumption keeps the aggregate caps accurate at every level without manual tracking.").

The Calculate Adjustment API supports extensibility for calculating the adjusted amount. Admin users can configure custom calculations via an expression set or an integration procedure. The API uses a prebuilt executable expression set template for all default calculations of policy coverages. Customers can also use custom calculations for specific policy coverages.

There are two options for extensibility:

- Extend the executable template with your own expression set and calculations.
    - You can modify the calculation steps in the default expression set template and save it as a new custom expression set.
    - When you create an expression set from scratch, make sure that you set the usage type to **Insurance Claim Processing**. Create local variables named **ClaimedAmount** and **AdjustedAmount**. For creating CCPA, use the naming convention `<category>_DeductionAmount` for local variables. In addition, mark all local variables, except for ClaimedAmount, with **Include in Output**. Refer to the default template for this configuration.
    - This custom expression set can be used for any policy coverage, provided it's configured in the payment processing setup.
    - Only one expression set can be active for a specific coverage product.
- Use integration procedures to extend beyond the expression set.

When an incoming claim coverage is received, the system identifies the coverage product and the calculation component configured in the payment processing setup at design time. Based on this information, the API uses either an integration procedure or an expression set. If nothing is configured, the default expression set is used for calculation. The expression set uses the Policy Limit Context during the calculation. The output from the Get Current Standings API is stored in this context and is then used to calculate the adjustments.

Let's imagine a scenario where your car is involved in an accident, and you have the following auto insurance policy details:

**Auto Insurance Plan Details:**

- **Deductible:** $1,000 - This is the amount you pay for covered repairs before your auto insurance starts to cover expenses, similar to the health insurance deductible.
- **Coinsurance:** 10% - After meeting the deductible, you pay 10% of the remaining repair costs for a covered claim, and your insurance covers 90%.
- **Out-of-Pocket Maximum (OOPM):** Maximum policyholder contribution for a single claim is $3,000. This is the maximum amount you will pay out-of-pocket for a single covered incident, after which your insurance covers 100% of the remaining costs for that specific claim.

**Auto Repair Costs:** Total Car Repair Cost: $15,000

1. Pay the deductible first:
    
    - For the first $1,000 of your car repair expenses, you pay 100%. After paying this amount, your deductible is met.
    - Remaining balance of car repair after deductible: $15,000 - $1,000 = $14,000.
2. Apply coinsurance:
    
    - You pay 10% of the remaining $14,000 until you hit the OOPM. Your insurance covers the other 90%.
    - Your coinsurance responsibility: $14,000 × 10% = $1,400.
3. Check if you've reached the maximum OOPM:
    
    - You've already paid $1,000 (deductible) + $1,400 (coinsurance) = $2,400.
    - Your plan's OOPM is $3,000. Since $2,400 is less than $3,000, you haven't yet reached your maximum out-of-pocket for this claim. You would continue paying your coinsurance until you hit $3,000.
    - Amount remaining to reach OOPM: $3,000 - $2,400 = $600.
    - However, in this specific example, your calculated coinsurance ($1,400) didn't exceed the OOPM when added to your deductible. So, in this instance, the full coinsurance would be paid, and your total out-of-pocket would be $2,400.
    
    Your total contribution so far is $1,000 (deductible) + $1,400 (coinsurance) = $2,400.
4. Total amount you pay out-of-pocket for this claim:
    
    - Deductible: $1,000
    - Coinsurance: $1,400
    - Total out-of-pocket costs for this single claim: $2,400.
5. If the coverage limit matches or exceeds the remaining amount of $12,600, the insurance covers the amount.
    
    - Coverage limit: $15,000
    - Your total car repair cost was $15,000.
    - You paid $2,400.
    - Remaining amount: $15,000 - $2,400 = $12,600
    - Insurance covers the remaining: $15,000 - $2,400 = $12,600
6. If the coverage limit is less than the remaining amount of $12,600, say $10,000, the insurance covers only up to the limit.
    
    - Coverage limit: $10,000
    - Your total car repair cost was $15,000.
    - You paid $2,400.
    - Remaining amount: $15,000 - $2,400 = $12,600
    - Insurance covers up to the coverage limit: $10,000

## Process Policy Limits API

The Process Policy Limits API processes the policy limits for the loss item in a claim. It verifies the available limits against a policy coverage across various scopes for the Limit-Currency and Limit-Unit Count categories. The API also accepts an optional payment detail ID parameter. When you configure a CCPD field set for a coverage and provide the CCPD record ID as the payment detail ID, the service uses the ID to fetch the fields from the field set and makes them available as input to the configured Expression Set or Integration Procedure. The API response indicates whether the limit is exceeded and the excess currency amount or unit count. Based on this information, claim adjusters can stop payments or make reserve adjustments. By using an expression set for precise calculations and supporting custom data queries and complex calculations, the API helps reduce manual errors and improve financial accuracy. The API invokes the Get Current Standings API to retrieve the current consumption of the policy limits and then processes the policy limits.

The API uses a prebuilt file based executable expression set template for all default calculations of policy coverages. Customers can also use custom calculations for specific policy coverages. The Process Policy Limits API supports extensibility for processing the limits. Admin users can configure custom calculations via an expression set or an integration procedure. There are two options for extensibility.

There are two options for extensibility:

- Extend the executable template with your own expression set and calculations.
    - You can modify the calculation steps in the default expression set template and save it as a new custom expression set.
    - This custom expression set can be used for any policy coverage, provided it's configured in the payment processing setup.
    - Only one expression set can be active for a specific coverage product.
- Use integration procedures to:
    - Extend beyond the expression set
    - Incorporate data for entities other than CCPD, IPL, and IPLT. This includes claimant or account data, such as age, region, or employer group.
    - Implement advanced obligation logic, such as age-based coinsurance rebates.

When an incoming claim coverage is received, the system identifies the coverage product and the processing limit component configured in the payment processing setup at design time. Based on this information, the API uses either an integration procedure or an expression set. If nothing is configured, the default expression set is used for calculation. The expression set uses the Policy Limit Context during the calculation. The output from the Get Current Standings API is stored in this context and is then used to calculate the process limits.

When hierarchical limit consumption is enabled, the API updates limit trackings for the local coverage and all ancestor coverage limits within the same bundle. See [Hierarchical Limit Processing for Child Policy Coverages](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_coverage_hierarchy.htm&release=264.0.0&type=5 "Policy coverages use parent-child relationships to cap the overall exposure for a group of child coverages that have their own terms or limits. With hierarchical limit processing, limit consumption for a claim payment on a child coverage causes an identical deduction from the parent and higher-level coverage limits. The hierarchical consumption keeps the aggregate caps accurate at every level without manual tracking.").

## Create Claim Coverage Payment Detail API

For loss items, the Create Claim Coverage Payment Detail (CCPD) API creates the CCPD records by using a set of user inputs such as the claimed amount, the adjusted amount, and coverage payment type. The API invokes the Get Current Standings API to retrieve the current consumption of the policy limits and validates adjustment amount sent as input. In addition, it creates Insurance Policy Limit Tracking and Claim Coverage Payment Adjustment records. For expense items, the API only creates the CCPD record based on the inputs provided.

When hierarchical limit consumption is enabled, the API creates Insurance Policy Limit Tracking records for both child and ancestor coverage limits. See [Hierarchical Limit Processing for Child Policy Coverages](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_coverage_hierarchy.htm&release=264.0.0&type=5 "Policy coverages use parent-child relationships to cap the overall exposure for a group of child coverages that have their own terms or limits. With hierarchical limit processing, limit consumption for a claim payment on a child coverage causes an identical deduction from the parent and higher-level coverage limits. The hierarchical consumption keeps the aggregate caps accurate at every level without manual tracking.").

## Edit Claim Coverage Payment Detail API

For a claim coverage payment detail record with a Draft status, the API enables an adjuster to update information such as the claimed amount, adjusted amount, description, recipient, limit count, and additional fields. For expense items, the API updates the claim coverage payment detail record based on the user input. For loss items, if the claimed amount is modified, the API calls the Recalculate Adjustments API with the user input to reverse policy limit consumption and recalculate limits and adjustments. Based on the Recalculate Adjustments API output, the API creates insurance policy limit tracking records to roll back previous consumption and to track the revised consumption for a full audit trail. Then, the API deactivates previously created claim coverage payment adjustment records and creates new records to capture the recalculated adjustments. Finally, the API updates the claim coverage payment detail record. If the claimed amount isn’t modified, the API doesn’t call the Recalculate Adjustments API and updates details such as description, recipient, limit count, or additional fields.

## Recalculate Adjustments API

The API recalculates the adjustment and limit consumption for a loss item when an adjuster edits the claim coverage payment detail record to update the claimed amount. The input parameters for this API are the claimed amount, claim ID, and claim coverage ID, and an optional additional fields parameter. When you configure a CCPD field set for a coverage, the additional fields parameter contains a JSON object that has the updated fields and values. The API fetches all the fields from the field set, merges the updated values, and makes the complete set available to the configured Expression Set or Integration Procedure as additional fields. The API returns the recalculated adjusted amount and reason, and the details to create new insurance policy limit tracking and claim coverage payment adjustment records.

## Cancel Claim Coverage Payment Detail API

The Cancel Claim Coverage Payment Detail (CCPD) API cancels the payment for a claim coverage payment detail record. For Loss type claims, it also reverses the insurance policy limit tracking data to roll back the policy limit consumption. In addition to this, the API also deactivates any Claim Coverage Payment Adjustment (CCPA) records created due to the initial adjustments. Claim Adjusters use this API to cancel payments due to changes in claim validity, coverage adjustments, or processing errors. The API ensures that policy consumptions are accurately restored and financial records remain precise.

## Delete Claim Coverage Payment Detail API

The Delete Claim Coverage Payment Detail (CCPD) API removes the unpaid claim coverage payment details by updating the CCPD record status to Deleted. It also reverses the insurance policy limit tracking data to roll back consumption for the type Loss. In addition to this, the API also deactivates any CCPAs created due to the initial adjustments. Claim Adjusters use this API to soft-delete unpaid CCPD records from the system, ensuring data accuracy and proper limit management.

## Pay Claim Coverage Payment Detail API

The Pay Claim Coverage Payment Detail (CCPD) API handles the processing of payments for CCPD records. The API first calls the Check Financial Authority API to determine whether the adjuster who initiated the payment has financial authority as of the payment date. If the authority is insufficient, the API changes the CCPD status to Pending Authority and creates an approval request instead of processing the payment. If the authority is sufficient, or no financial authority record matches the payer, the API updates the CCPD status to Paid. The API then checks policy limits to make sure the adjusted amount doesn't exceed the available limits. If the limits are within the threshold, the API processes the payment, creates Insurance Policy Limit Tracking records to account for limit consumption, and updates the payment summary. If any limit-based attribute is exceeded, the system blocks the payment. The response includes the hasFinancialAuthority and isFinancialAuthorityConfigured values to indicate whether the adjuster had financial authority to make the payment and whether financial authority was defined for the adjuster.

When hierarchical limit consumption is enabled, the API processes limits across the coverage hierarchy and creates tracking records for ancestor coverage limits. See [Hierarchical Limit Processing for Child Policy Coverages](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_coverage_hierarchy.htm&release=264.0.0&type=5 "Policy coverages use parent-child relationships to cap the overall exposure for a group of child coverages that have their own terms or limits. With hierarchical limit processing, limit consumption for a claim payment on a child coverage causes an identical deduction from the parent and higher-level coverage limits. The hierarchical consumption keeps the aggregate caps accurate at every level without manual tracking.").

## Bulk Pay Claim Coverage Payment Details API

Use the Bulk Pay Claim Coverage Payment Details API to submit multiple CCPD records for asynchronous bulk payment processing in a single request. The API accepts up to 10,000 CCPD record IDs, groups them by original policy, and dispatches them for background processing. The API processes groups in parallel and records within each group sequentially, maintaining accurate policy limit tracking. The API returns a request ID immediately, before processing completes.

To check the status of a submitted request:

- Query the Insurance Async Bulk Request record using the returned requestId to check submission status.
- Check the associated Insurance Async Bulk Record Detail records for per-record processing outcomes.
- Subscribe to the InsAsyncBulkRequestStatusChangedEvent platform event to receive real-time notification when all groups complete.

To cancel an in-progress request, find the Insurance Async Bulk Request that matches the request ID using the API or a custom report, and update its status to Cancelled. The system doesn't roll back records already processed before cancellation.

For limits and processing behavior, see [Considerations for Claims Financials](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_considr_for_using_claim_fincl.htm&release=264.0.0&type=5 "Review these considerations related to Claims Financials."). For more information on the API, see [Bulk Pay Claim Coverage Payment Details (POST)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_bulk_pay_claim_coverage_payment_detail.htm).

## Pay Ex Gratia API

For loss items, the API enables an adjuster to authorize exceptional payments that exceed the policy limits. The API first calls the Check Financial Authority API to determine whether the adjuster who initiated the payment has financial authority as of the payment date. If the authority is insufficient, the API changes the CCPD status to Pending Authority and creates an approval request instead of processing the payment. If the authority is sufficient, or no financial authority record matches the payer, the API creates insurance policy limit tracking records to track limit consumption up to the allowed threshold. In the claim coverage payment detail record, the API captures the excess amount or units authorized and the reason that the adjuster provides, and sets the status of the record to Paid Ex Gratia.

The Pay Ex Gratia API also checks the payer's financial authority before it processes the payment.

## Check Financial Authority API

The Check Financial Authority API evaluates whether the current user has the financial authority to approve the adjusted amount of a claim coverage payment detail record. The API is read-only. It doesn't change the payment status or process the payment.

The response indicates whether a financial authority record is configured for the user, whether the user has authority for the amount, whether the payment is allowed, and the maximum approval amount from the matched record. If the user's authority is insufficient, the response includes error details.

#### See Also

- [Contextual Data in Custom Calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_contextual_data_in_custom_calculations.htm&release=264.0.0&type=5 "When you configure a field set for a coverage product, fields from the field set become available in your custom expression set or Integration Procedure. Use the fields for context-aware adjustment calculations and limit processing.")
- [Insurance Claims Business APIs](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_claim_business_api_overview.htm)