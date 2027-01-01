---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c427d25701d821b837deedf9a87bc3f652b47ba97898df9dad201877b94106d
title: Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_claims_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40a01e27b7fd60ad2073d9ae89a114ed6f0c1dfbcd3828ea5f4d1686c0778521
description: Process a claim on a child coverage factoring in the limit balances of the coverages above it in the hierarchy, and track limit consumption at all levels. Send richer contextual data to your custom calculation logic for adjustments and limit tracking. Pay multiple amounts across coverages for a claim in a single batch request.
products:
  - Cross Cloud
release: "262"
---
# Claims Management

Process a claim on a child coverage factoring in the limit balances of the coverages above it in the hierarchy, and track limit consumption at all levels. Send richer contextual data to your custom calculation logic for adjustments and limit tracking. Pay multiple amounts across coverages for a claim in a single batch request.

- **[Process Claims on Child Coverages with Hierarchical Limit Consumption](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_process_claims_on_child_coverages.htm&release=262.0.0&type=5)**  
    Adjust the payout for a claim on a child coverage based on the currency and count limit balances for the related coverages up the hierarchy. Apply the deductible, copay, coinsurance, and out-of-pocket maximum for the child coverage. When you finalize the payment, deduct the payout from limit balances at each level of the coverage hierarchy and accurately track consumption.
- **[Use More Contextual Data in Claims Adjustment and Policy Limit Calculations](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_use_contextual_data_in_claims_calculations.htm&release=262.0.0&type=5)**  
    Pass contextual details, such as network type and discount codes, into your custom calculation logic for adjusting the claim amount or tracking policy limit consumption. Previously, you could send only the claimed amount, adjusted amount, and the count limit to your calculation logic.
- **[Pay Multiple Claim Amounts in a Batch](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_pay-multiple-claim-amounts-in-a-batch.htm&release=262.0.0&type=5)**  
    Process multiple claim amounts across coverages in a claim as an asynchronous batch. Payment succeeds for amounts that meet coverage and policy limits and fails for amounts that exceed the limits. When the batch processing is complete, you get a notification about whether the payments succeeded or failed. Previously, you paid one claim amount at a time.
- **[New and Changed Connect REST APIs in Insurance Claims Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_api_requests.htm&release=262.0.0&type=5)**  
    Use the new property in insurance to process policy limits for specific payment detail records associated with loss items during claim processing. Specify business-specific additional details when calculating the adjusted amount for a claim loss item or recalculating the adjusted amount for an existing claim coverage payment detail record. Improve claim settlement efficiency by processing payments in bulk for large volumes of Claim Coverage Payment Detail (CCPD) records.
- **[New and Changed Invocable Actions in Insurance Claims Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_new_and_changed_invocable_actions.htm&release=262.0.0&type=5)**  
    Specify business-specific additional standard or custom fields when you calculate or recalculate the adjusted amounts for a claim loss item. Accelerate claims settlement efficiency by processing payments in bulk for a large volume of Claim Coverage Payment Detail (CCPD) records.