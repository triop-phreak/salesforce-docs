---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e5470ddebb36f1084cc72828d850a5e002fdccc49a3c3bb1d9e113810da5155
title: Hierarchical Structure and Features of Multiroot Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_features_multiroot_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_features_multiroot_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 401e019b4e09c5f86b4510663cc005082ed9fa9898d1eaf81d4646ffa3a31c2a
description: Multiroot policies are organized in a hierarchical structure. A parent policy serves as the primary entity, connecting to multiple child policies, each representing a specific insurance product within the bundle. This approach provides a clear and comprehensive representation of the entire multiroot policy.
products:
  - Insurance
release: "264"
---
# Hierarchical Structure and Features of Multiroot Policies

Multiroot policies are organized in a hierarchical structure. A parent policy serves as the primary entity, connecting to multiple child policies, each representing a specific insurance product within the bundle. This approach provides a clear and comprehensive representation of the entire multiroot policy.

- Multiroot policies adhere to a parent-child structure with one parent policy and corresponding child policies for each root product in the quote.
- If a policy was originally issued with just one product, but if you plan to add multiple products under the same policy, you must still use the create multiroot policy service. Similarly, if a policy is left with just one product due to the removal of products during a policy endorsement, it continues to maintain a parent-child relationship.
- In a multiroot policy, you can perform a transaction operation only on the parent policy. You can't endorse a child policy.
- Multiroot services are run by using only the quote ID.