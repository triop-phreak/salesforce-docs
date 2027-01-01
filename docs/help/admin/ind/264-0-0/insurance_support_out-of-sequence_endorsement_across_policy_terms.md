---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 136e1eb612043161bc787c85f551b24efab735e8a823561934f70c70596fd379
title: Support Out-of-Sequence Endorsement Across Policy Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_support_out-of-sequence_endorsement_across_policy_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_support_out-of-sequence_endorsement_across_policy_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e9af1e6e54dd6296172856f16ffb13a452bf58cfd408de7731d9e6428af5226
description: Perform a backdated change on a policy when one or more future policy versions with an effective date later than the endorsement date exists and automatically apply the change on all future policy versions. External customers can use InsPolicyService:createOutOfSequencePolicyVersion to perform an out-of-sequence endorsement and InsPolicyService:getOutOfSequenceEndorsementStatus to retrieve the endorsement status.
products:
  - Insurance
release: "264"
---
# Support Out-of-Sequence Endorsement Across Policy Terms

Perform a backdated change on a policy when one or more future policy versions with an effective date later than the endorsement date exists and automatically apply the change on all future policy versions. External customers can use `InsPolicyService:createOutOfSequencePolicyVersion` to perform an out-of-sequence endorsement and `InsPolicyService:getOutOfSequenceEndorsementStatus` to retrieve the endorsement status.

**Where**: This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**How**: Before you begin an out-of-sequence endorsement, complete these prerequisites:

- Set the **EnableOutOfSequenceEndorsement** custom setting to **true**.
- Populate the same **Reference Policy Number** on all the policy versions for a given insurance policy.
- When performing an out-of-sequence endorsement using the `InsPolicyService:createOutOfSequencePolicyVersion` service, set createTransaction and includePaymentSchedule options to true. Setting these options to true enables payment schedules and transactions for the current policy term.

## See Also

- [Manage an Out-of-Sequence Endorsement](https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_out_of_sequence_endorsement.htm&release=264.0.0&type=5 "An out-of-sequence endorsement is a modification to a policy with an effective date that is earlier than the effective date of another endorsement already bound on the policy. All the backdated changes are automatically applied on top of future policy versions within and across the policy terms.")