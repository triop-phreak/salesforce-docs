---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 167932caf8262bc4558cc7d67f52fda8764f85f1f3e5546c180d9444394299a8
title: Policy Administration Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_administration_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_administration_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53a2be91757c3ebded9606e514672a9a9a6ad7f16c0727ed023b3c5336d7e77f
description: Perform out-of-sequence transactions for multi-term policies, and generate transaction breakdowns and payment schedules. Identify the appropriate pricing procedure to use during policy updates by using the ratingDate option in updated services.
products:
  - Insurance
release: "264"
---
# Policy Administration Enhancements

Perform out-of-sequence transactions for multi-term policies, and generate transaction breakdowns and payment schedules. Identify the appropriate pricing procedure to use during policy updates by using the `ratingDate` option in updated services.

- **[Support Payment Schedule and Out-of-Sequence Transactions for Multi-Term Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_support_payment_schedule_and_out_of_sequence_transaction_for_multi_term_policies.htm&release=264.0.0&type=5)**  
    You can now perform out-of-sequence transactions for multi-term policies and populate insurance policy payment schedules for these transactions. Customers can perform backdated transactions in past policy term. The changes are applied to future policy terms. Carriers can stay informed about the updated insurance policy payment schedules for these transactions.
- **[Support Transaction and Payment Schedule Breakdown for Out-of-Sequence Endorsement](https://help.salesforce.com/s/articleView?id=ind.insurance_support_transaction_and_payment_schedule_breakdown_for_out_of_sequence_endorsement.htm&release=264.0.0&type=5)**  
    The InsPolicyService:createOutOfSequencePolicyVersion service now supports generating transaction breakdowns and payment schedule entry details for out-of-sequence transactions. Customers can see the premium, tax, and fee contribution from policy components and surcharges if defined at the root product level for out-of-sequence endorsement.
- **[Use the Rating Date During Policy Lifecycle](https://help.salesforce.com/s/articleView?id=ind.insurance_use_the_rating_date_during_policy_lifecycle.htm&release=264.0.0&type=5)**  
    Use the rating dates to determine the pricing procedures to apply during mid-term adjustments, renewals, and out-of-sequence endorsements. Insurance providers can use a date other than the effective date to calculate the insurance policy premium.