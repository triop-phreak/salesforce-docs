---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc8669df659c6357de76c825bd1d92282db9da401edba43fe65d9615b1624482
title: Set Up Referral Assignment Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_setup_assignment_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_setup_assignment_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66f52dec8e2e17631915a0d32908439a96d489a30dfa8310285806e933af3619
description: Automatically route incoming referrals to the right specialists to ensure timely follow-up. Select an assignment rule engine before you create rules.
products:
  - Financial Services
release: "264"
---
# Set Up Referral Assignment Rules

Automatically route incoming referrals to the right specialists to ensure timely follow-up. Select an assignment rule engine before you create rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Select an assignment rule engine to create assignment rules.

- Key-Value Based Assignment Engine: Matches referrals to the right specialists by defining logical conditions with direct field-level comparisons. For example, Area of Interest equals "Alternative Investments" and estimated value is greater than $50,000.
- Expression Set-Based Assignment (Business Rules Engine): Connects routing logic to a published expression set to evaluate intricate business rules and extensive routing criteria. For example, combining territory rules, estimated value thresholds, and advisor capacity.

Keep these considerations in mind when selecting an assignment engine:

- You can switch assignment methods at any time. Changing your selected method doesn't delete existing rules; rules created under the inactive method remain saved in your org.
- The active assignment engine uses its configured rules to evaluate and route incoming referrals.
- Switching between assignment engines doesn't convert existing rules to the new format.

Use one of these assignment engines to create referral assignment rules.

1. [Create referral assignment rules with key-value based assignment.](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_assignment_rules.htm&language=en_US)
2. [Create referral assignment rules with Business Rules Engine based assignment.](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_assignment_rules.htm&language=en_US)

- **[Create Key-Value Based Referral Assignment Rules](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_assignment_rules.htm&release=264.0.0&type=5)**  
    Create referral assignment rules by defining logical conditions that are built from direct field-level comparisons. Define rule entries and set their evaluation order so that the assignment engine assigns each referral to the first matching entry and stops evaluating.
- **[Create Referral Assignment Rules with Expression Sets](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_assignment_rules_with_expression_set.htm&release=264.0.0&type=5)**  
    Create a referral assignment rule by using a Business Rules Engine expression set to evaluate complex, multi-condition routing logic. Use expression sets when your assignment criteria depend on decision matrices, calculated thresholds, or multi-tiered rules.