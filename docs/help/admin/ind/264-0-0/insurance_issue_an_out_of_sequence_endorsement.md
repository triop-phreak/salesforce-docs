---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2143cf89ccf4e79b85083a2d50598d0f31cbb0beee006b4fe37ace51c1dcf4eb
title: Issue an Out-of-Sequence Endorsement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_issue_an_out_of_sequence_endorsement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_issue_an_out_of_sequence_endorsement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e429df8ab523929d4b3470c5a079ff477325031f88fc0fdf2f74967060d61f7a
description: Create endorsements for transactions that have an effective date prior to the effective date of another active transaction on the same policy. All the backdated changes are automatically applied on top of existing policy endorsements within the term of the policy.
products:
  - Insurance
release: "264"
---
# Issue an Out-of-Sequence Endorsement

Create endorsements for transactions that have an effective date prior to the effective date of another active transaction on the same policy. All the backdated changes are automatically applied on top of existing policy endorsements within the term of the policy.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**How:** Specify an effective date in the Modify Policy window that is before the effective date of another transaction on the policy.

## See Also

[Manage an Out-of-Sequence Endorsement](https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_out_of_sequence_endorsement.htm&release=264.0.0&type=5 "An out-of-sequence endorsement is a modification to a policy with an effective date that is earlier than the effective date of another endorsement already bound on the policy. All the backdated changes are automatically applied on top of future policy versions within and across the policy terms.")