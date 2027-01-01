---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cefa7f4005cf6e0f43b319914bbdece76b0e36b9eb0457550428f8445016920
title: Change the Writing Carrier Account During Policy Renewal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_brokerage_change_writing_carrier_account_policy_renewal.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_change_writing_carrier_account_policy_renewal.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aae1a68e122e6b4234e1a906cdaa3dd81cb7f0f143e73751b864af323f2be0aa
description: Move a policy to a new carrier or a different account for the same carrier at renewal without canceling and reissuing.
products:
  - Cross Cloud
release: "262"
---
# Change the Writing Carrier Account During Policy Renewal

Move a policy to a new carrier or a different account for the same carrier at renewal without canceling and reissuing.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions where Financial Services Cloud and Insurance Brokerage are enabled.

**When:** This feature is available starting the week of August 3, 2026.

**Why:** Previously, Writing Carrier Account was read-only in the renew workflow. Now, you can change the writing carrier during renewal without canceling and reissuing the policy.

**How:** In the renew workflow, update Writing Carrier Account before you complete the renewal. Renewal APIs and invocable actions also accept the new writing carrier account.