---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aeff785f89513dd755c4d931292914bdb4452a1d11a5c4213fc1d59a62ec305
title: Policy Management Key Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_root_policy_management_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_policy_management_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7421258237c6c0859a123b08e4167bb6f22ff9d286843a49b47bb595b6c91773
description: Understand how multi-root policies handle lifecycle operations, financial rollups, asynchronous processing, structure rules, and configuration behavior across parent and child policies.
products:
  - Insurance
release: "264"
---
# Policy Management Key Considerations

Understand how multi-root policies handle lifecycle operations, financial rollups, asynchronous processing, structure rules, and configuration behavior across parent and child policies.

- Multi-root policies follow a parent–child structure and operate with a lifecycle distinct from single-root policies. All lifecycle operations, including renewal and endorsement, occur at the parent policy level.
- Premiums and taxes calculate at the child policy level and roll up to the parent policy to provide a consolidated financial view.
- Multi-root policy lifecycle operations run asynchronously through a separate set of APIs. Users receive status updates through bell icon notifications or by subscribing to lifecycle events such as Insurance Policy Issuance Status Event for policy issuance.
- The parent policy acts as a container for the multi-root structure and isn’t associated with products, attributes, clauses, or surcharges.
- Surcharges and clauses are supported at each root product in a quote and the corresponding child policy.
- Single-root and multi-root policies can’t be converted between each other. A multi-root policy can start with a single root product and still follow the multi-root lifecycle.
- All child policies under the same parent policy use the same currency.
- Configure additional fields at the parent policy level using the predefined instance key parentPolicyIdentifier.
- Child policies support custom reference numbers. Reference numbers remain unchangeable once set and default to the policy ID when not provided. When you add a new child policy during endorsement or renewal, you can assign a reference number using additional fields. If you don’t specify a reference number, it defaults to the ID of the policy.
- Set rating date at the parent policy level using the additional fields. This date applies uniformly to both parent and child policies. Rating dates provided at the child policy level don’t affect pricing or computation logic. However, the rating date set at parent will be used for further processing such as passing it during renewal or endorsement quote.
- Each child policy creates a transaction record. The parent policy creates a corresponding transaction that represents the rolled-up amounts from all child policy transactions.