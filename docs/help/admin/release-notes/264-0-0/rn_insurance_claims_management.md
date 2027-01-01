---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3787db18f487e5ed0ee87188fe404e69037fa590c2b791b82f9e19b9b99a11f0
title: Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_claims_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00885a4d043d5205045fe04c7579c9cf59b8c99528b4e7f0cf8a5c1225b0ca69
description: Speed up claim payment approvals with built-in financial authority controls, protect claim budgets with automated reserve checks, and improve payouts by enforcing the policy terms defined for each insured asset or person.
products:
  - Cross Cloud
release: "264"
---
# Claims Management

Speed up claim payment approvals with built-in financial authority controls, protect claim budgets with automated reserve checks, and improve payouts by enforcing the policy terms defined for each insured asset or person.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Digital Insurance.

- **[Protect Claim Budgets with Automated Reserve Checks at Payment Time](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_reserve_checks.htm&release=264.0.0&type=5)**  
    Set loss and expense reserves directly on each claim to establish a financial plan for the overall claim, alongside the reserves your adjusters already maintain on each claim coverage. At payment time, standard payments stay within the loss and expense limits you set at both the claim and coverage levels, and ex-gratia payments complete with a warning so your adjusters can handle exceptional cases. Supervisors can look up every reserve change with the amount and reason for each adjustment. After each payment, your adjusters see the remaining reserve at both the claim and coverage levels.
- **[Streamline Claim Payment Approvals with Built-In Financial Authority Controls](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_financial_authority.htm&release=264.0.0&type=5)**  
    Keep your claims team focused on adjudicating claims while high-value payments reach the right manager for approval automatically. Adjusters submit payments with instant visibility into whether each one falls within their authority and managers receive high-value approval requests directly in their queue. Your team no longer needs to track down approvers manually or wait on email chains for a high-value payment to clear. Claims get paid faster, compliance is maintained without extra effort, and every decision is on record.
- **[Improve Claim Payouts by Enforcing Policy Terms for an Insured Asset or Person](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_policy_terms.htm&release=264.0.0&type=5)**  
    When your adjusters determine claim payouts, automatically apply the policy terms defined for the insured asset or person involved in the claim incident. For example, if vehicles on a fleet policy each carry a different deductible, the payout for a claim on a vehicle reflects its deductible. If members on a medical policy each carry a different copay, the payout for a member accounts for their copay. Your adjusters can track exactly how each payout affects the limits for each asset or person.
- **[New Connect REST APIs in Insurance Claims Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_connect_api_resources.htm&release=264.0.0&type=5)**  
    Check whether the current user has sufficient financial authority to approve a claim coverage payment detail.
- **[Changed Connect REST API Request Bodies in Insurance Claims Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_api_request_bodies.htm&release=264.0.0&type=5)**  
    Set loss and expense reserves when you create or update a claim, and control which pre-payment checks run when you pay or make an ex gratia payment for a claim coverage payment detail.
- **[Changed Connect REST API Response Bodies in Insurance Claims Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_api_response_bodies.htm&release=264.0.0&type=5)**  
    Retrieve the current loss and expense reserve amounts when you get claim details, get warnings when a claim coverage reserve exceeds the claim-level reserve, and retrieve financial authority details, remaining reserve amounts, and warnings after payment or an ex gratia payment.
- **[New Connect in Apex Methods in Insurance Claims Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_connect_in_apex_methods.htm&release=264.0.0&type=5)**  
    Check whether the current user has sufficient financial authority to approve a claim coverage payment detail by using these Connect in Apex methods.
- **[Changed Connect in Apex Input Classes in Insurance Claims Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_in_apex_input_classes.htm&release=264.0.0&type=5)**  
    Set loss and expense reserves when you create or update a claim, and control which pre-payment checks run when you pay or make an ex gratia payment for a claim coverage payment detail.
- **[Changed Connect in Apex Output Classes in Insurance Claims Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_in_apex_output_classes.htm&release=264.0.0&type=5)**  
    Retrieve the current loss and expense reserve amounts when you get a claim, get warnings when a claim coverage reserve exceeds the claim-level reserve, and retrieve financial authority details, remaining reserve amounts, and warnings after payment or an ex gratia payment.
- **[New and Changed Invocable Actions in Insurance Claims Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_invocable_actions.htm&release=264.0.0&type=5)**  
    Check whether the user has sufficient financial authority to pay a payment detail record. Set loss and expense reserves when you create or update a claim, retrieve the current reserve amounts when you get a claim, and control pre-payment checks and retrieve remaining reserve amounts when you pay or make an ex gratia payment for a claim coverage payment detail, by using the updated standard invocable actions.