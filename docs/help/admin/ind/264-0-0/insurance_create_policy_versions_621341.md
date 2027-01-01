---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f47fea070712dfa0a855274db8fe2dc2ea44d2e32567e0bff858584e3a098ec5
title: Create Policy Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_policy_versions_621341.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_policy_versions_621341.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e176ebbfb55ff61f3f981fcb718859035cbf6e00faa3a8423a8333f19f60b30
description: With policy versioning, all changes to a policy are tracked in different versions of that policy. So you can create a new version of an existing policy, while maintaining the existing policy record as-is.
products:
  - Insurance
release: "264"
---
# Create Policy Versions

With policy versioning, all changes to a policy are tracked in different versions of that policy. So you can create a new version of an existing policy, while maintaining the existing policy record as-is.

You can create versions of existing policies from a Policy (Asset) record. To create a new version of a policy, you must first create an Endorsement (mid-term adjustment) quote, then issue the new policy from that quote.

1. On an Insurance Policy or Policy (Asset) record, click the **Modify Policy** button on the **Actions** panel.
2. A dialog box opens. You can edit the information in the **Asset Name** and **Effective Date** fields as necessary.
    
    - **Asset Name**: The name of the policy version you are creating. This field pre-fills with the name of the current policy.
    - **Effective Date**: The date the new version of the policy goes into effect.
3. Click **Create** to generate an Endorsement quote. You can add, remove, edit coverages, and insured items as needed. You can see how the changes affect the price with [Real-time Price Re-rating](https://help.salesforce.com/s/articleView?id=ind.insurance_single_root_quoting_612298.htm&release=264.0.0&type=5 "You can configure quotes directly in the Quote object, without any need to go through an OmniScript flow.").
4. Once you have finished making changes to the quote, click the **Issue Policy** button in the **Actions** panel.
5. A dialog box opens. You can edit the information in the **Asset Name** field as necessary.
6. Click **Create** to finish issuing the new version of the policy from the Endorsement quote.
7. After you have issued the policy, you can view the new **Transaction** and **Revenue Schedule** on the Insurance Policy or Policy (Asset) record.