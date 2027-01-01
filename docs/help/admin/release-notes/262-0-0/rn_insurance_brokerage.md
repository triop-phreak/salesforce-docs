---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 546cf3fb21b83c871983bc12bf3827fc8aa6ac7e2e1613eb371cddedfe7b497c
title: Insurance Brokerage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_brokerage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35a62a42bb286e5a3f811f65224d429a7bbaaad038afb24160889842cd351fe2
description: Reinstate canceled policies, view complete policy details, and manage plan benefits with better validation and data support. Price change endorsements generate delta transactions to ensure accurate billing across milestone, upfront, and term-based billing models.
products:
  - Cross Cloud
release: "262"
---
# Insurance Brokerage

Reinstate canceled policies, view complete policy details, and manage plan benefits with better validation and data support. Price change endorsements generate delta transactions to ensure accurate billing across milestone, upfront, and term-based billing models.

- **[Support Producer Split Management for Person Accounts](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_support_producer_split_management_for_person_accounts.htm&release=262.0.0&type=5)**  
    Manage Producer Split Assignments and Producer Split Role Assignments on Person Accounts. Previously available only for Business Accounts, these capabilities are now supported on Person Accounts.
- **[Reinstate Canceled Policies in Insurance Brokerage](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_reinstate_canceled_policies_in_insurance_brokerage.htm&release=262.0.0&type=5)**  
    Restore canceled policies directly from the policy record and resume coverage from a specified date. The Reinstate action creates a new policy version based on the last canceled state, helping you quickly recover policies while maintaining continuity and audit history.
- **[View Policy Details in Insurance Brokerage](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_view_policy_details_in_insurance_brokerage.htm&release=262.0.0&type=5)**  
    Get a unified view of policy structure directly on the policy record. The Insurance Policy component displays policy data in a hierarchical tree, showing assets, coverages, participants, and rolled-up premiums to quickly understand the full policy in one place.
- **[Enhance Plan Benefits with Attribute Validation and Data Type Support](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_enhance_plan_benefits_with_attribute_validation_and_data_type_support.htm&release=262.0.0&type=5)**  
    Create plan benefits with greater accuracy using enforced attribute rules and expanded data type support. Required attributes are validated across UI and API, default values are prepopulated during creation, and new data types such as checkbox, date, and datetime ensure correct data capture.
- **[Handle Price Change Endorsements with Milestone Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_handle_price_change_endorsements_with_milestone_billing.htm&release=262.0.0&type=5)**  
    Easily process mid-term price changes by generating delta transactions for policy endorsements. Create precise milestone plans and billing schedules, and reduce the need for manual adjustments.
- **[Handle Price Change Endorsements for Upfront and Term-Based Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_handle_price_change_endorsements_for_upfront_and_term_based_billing.htm&release=262.0.0&type=5)**  
    Generate delta transactions, ensure accurate and consistent invoicing across billing treatments. When a policy is endorsed with pricing changes, the system generates delta transactions and applies them based on the selling model.
- **[New Connect REST APIs in Insurance Brokerage](https://help.salesforce.com/s/articleView?id=release-notes.rn_ins_brokerage_connect_api_resources.htm&release=262.0.0&type=5)**  
    Simplify insurance billing by calculating prorated policy values and executing data rollups for specific policies for insurance carriers. Issue, endorse, cancel, and reinstate individual insurance policies.
- **[New Invocable Actions in Insurance Brokerage](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_new_and_changed_invocable_actions.htm&release=262.0.0&type=5)**  
    Simplify the policy lifecycle events by using the standard invocable actions available with Insurance Brokerage.
- **[Create Custom Actions on Policy Participants and Coverages](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_custom_actions_policy_participants_coverages.htm&release=262.0.0&type=5)**  
    Extend Insurance Policy Participant and Insurance Policy Coverage with your own actions so brokers can run the automations your team configures from the record page.
- **[Change the Writing Carrier Account During Policy Renewal](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_change_writing_carrier_account_policy_renewal.htm&release=262.0.0&type=5)**  
    Move a policy to a new carrier or a different account for the same carrier at renewal without canceling and reissuing.
- **[Prevent Billing Errors with Billing Type Validation](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_billing_type_validation.htm&release=262.0.0&type=5)**  
    Specify whether the carrier or the broker bills the policy when you issue it. Configure which billing types you can send to billing in setup. If a policy's billing type isn't eligible, Send to Billing is hidden in the UI, and the API returns an error. If you don't configure eligible billing types, Send to Billing stays available for every billing type.