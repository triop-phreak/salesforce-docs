---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8252d95cad377314d58d4090102ff96b544d7201074efde02237ce4111bff347
title: Considerations and Limitations for Insurance Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_considerations_and_limitations_for_insurance_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_considerations_and_limitations_for_insurance_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9711df82de09078c61098ee1d1970b719bd5bc2ba2b545af19ba5e61f98d4c3
description: Here are some things to keep in mind about Insurance Policies.
products:
  - Insurance
release: "264"
---
# Considerations and Limitations for Insurance Policies

Here are some things to keep in mind about Insurance Policies.

- Policy administration supports only annual policy terms. Custom, daily, quarterly, half-yearly, and monthly policy terms aren't supported.
- The policy duration is determined by the effective date and expiration date. The duration of the first version of the policy can be less than 365 days, and for leap years, less than 366 days.​ You can perform endorsements, cancellations, renewals, reinstatements, and out-of-sequence endorsements on original policy versions with durations of less than a year. However, for renewals, the renewed policy duration is always 365 or 366 days.
- Policies with a duration of less than 365 or 366 days do not support Insurance Policy Transaction, Insurance Policy Payment Schedule, Insurance Payment Schedule Entry Detail, and Insurance Policy Transaction Detail.
- The endorsement transaction doesn't populate the revenue schedule.
- The Insurance Payment Schedule Entry Detail and Insurance Policy Transaction Detail don't have any premium amount at the root product level.
- You can't change the payment frequency within the policy term for payment schedules where the `useIsPaidFlag` is true.
- Policy administration supports only single-root products.
- For payment schedule calculations that involve division, the currency field on the insurance policy and other policy admin objects rounds off the number to two decimal places. Further operations on these numbers sometimes result in marginal rounding off errors in the total amount.

**Out-of-Sequence Endorsement**

- [InsPolicyService:createOutOfSequencePolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&release=264.0.0&type=5 "Use this service to initiate an out-of-sequence endorsement for a given policy.") doesn’t create policy terms.
- Out-of-Sequence payment schedule is supported only when you initiate an out-of-sequence endorsement using the [InsPolicyService:createOutOfSequencePolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&release=264.0.0&type=5 "Use this service to initiate an out-of-sequence endorsement for a given policy.") service.
- You can’t call a future method in triggers for Insurance Policies and related tables during an out-of-sequence operation.
- You can’t customize async job bell notifications.

**InsPolicyService:renewPoliciesInBatch**

Before you call [InsPolicyService:renewPoliciesInBatch](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__renewpoliciesinbatch.htm&release=264.0.0&type=5 "Use this service to control the number of Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of policy renewals."), understand the limits and what isn't supported:

- The service doesn't support passing in `userInputs` for a single policy.
- The service doesn't support passing in `additionalFields` node for a policy record.
- Repricing options can't be defined at a policy level.
- Service can't be called from a scheduled job.
- The creation of renewal quotes isn't supported.
- The service output doesn't report errors or success at the policy level.