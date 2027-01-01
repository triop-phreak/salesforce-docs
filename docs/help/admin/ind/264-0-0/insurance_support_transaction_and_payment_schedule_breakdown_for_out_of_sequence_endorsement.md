---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30d9fd7a4a38f44cf1fc5dab95cd7ac04eede72d31364eb488a0d72a350ae474
title: Support Transaction and Payment Schedule Breakdown for Out-of-Sequence Endorsement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_support_transaction_and_payment_schedule_breakdown_for_out_of_sequence_endorsement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_support_transaction_and_payment_schedule_breakdown_for_out_of_sequence_endorsement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c29aeb9d12e674f30f48530cb8afaa327b100a1b9e7837cd145fd345e9f1136f
description: The InsPolicyService:createOutOfSequencePolicyVersion service now supports generating transaction breakdowns and payment schedule entry details for out-of-sequence transactions. Customers can see the premium, tax, and fee contribution from policy components and surcharges if defined at the root product level for out-of-sequence endorsement.
products:
  - Insurance
release: "264"
---
# Support Transaction and Payment Schedule Breakdown for Out-of-Sequence Endorsement

The InsPolicyService:createOutOfSequencePolicyVersion service now supports generating transaction breakdowns and payment schedule entry details for out-of-sequence transactions. Customers can see the premium, tax, and fee contribution from policy components and surcharges if defined at the root product level for out-of-sequence endorsement.

**How**: Set includePaymentSchedule=true and createTransaction=true

**Where**: This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions.

**How**: Set includePaymentSchedule=true and createTransaction=true when initiating a single or multi-term out-of-sequence endorsement through the service flow.

## See Also

- [InsPolicyService:createOutOfSequencePolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&release=264.0.0&type=5 "Use this service to initiate an out-of-sequence endorsement for a given policy.")