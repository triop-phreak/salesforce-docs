---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da44f63cc77cb93177569b3a829abbfc08ae487fe6d11700d4cff1df074e19a6
title: View Transaction Breakdown for an Insurance Policy Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_view_transaction_breakdown_for_an_insurance_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_view_transaction_breakdown_for_an_insurance_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec0564dc9ba15e177fdfb73fc94176f1d16dbf681a191b958741800bb9be583d
description: "We've enhanced the Insurance Transaction Management to generate the transaction breakdowns for different payment frequencies and payment methods (Modal, Daily) for these policy transactions:"
products:
  - Insurance
release: "264"
---
# View Transaction Breakdown for an Insurance Policy Transaction

We've enhanced the Insurance Transaction Management to generate the transaction breakdowns for different payment frequencies and payment methods (Modal, Daily) for these policy transactions:

- Policy Issuance
- Policy Endorsement
- Policy Cancellation

You can now view the breakdown of a policy transaction amount into its individual components. The breakdown shows premiums, taxes, fees, policy surcharges, and contributions from policy components such as coverages, insured items, and participants.

**Where**: This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**How**: Configure the `InsPolicyTransactionDetail` object in the Related List of `InsurancePolicyTransaction` object.

## See Also

[Insurance Policy Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_transaction_621215.htm&release=264.0.0&type=5 "Insurance Policy Administration extends throughout the lifecycle of an insurance policy. Any updates made to a policy during its term are managed through policy transactions.")