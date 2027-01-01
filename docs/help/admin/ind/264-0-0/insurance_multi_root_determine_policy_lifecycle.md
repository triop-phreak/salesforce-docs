---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0f7b99217befe3878b8351e0afd5b5750a7d9eb9d2ca56e7d1d613db2376312
title: Determine the Policy Lifecycle at Issuance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_root_determine_policy_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_determine_policy_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1b4931d6f871817ab5644e6cc9ad10d6ad56f475eee798361f0b86aa28e09a6
description: At the time of policy issuance, you must decide whether the policy should follow a single-root or multi-root lifecycle. This decision applies even when the quote contains only one product.
products:
  - Insurance
release: "264"
---
# Determine the Policy Lifecycle at Issuance

At the time of policy issuance, you must decide whether the policy should follow a single-root or multi-root lifecycle. This decision applies even when the quote contains only one product.

This decision determines how endorsement and renewal operate for the policy. All lifecycle operations for multi-root policies occur only at the parent policy level. The multi-level coverage hierarchies configured during quoting persist throughout policy lifecycle operations.

- If a policy follows the multi-root lifecycle, it always maintains a parent–child structure.
- Single-root and multi-root policies can’t be converted between each other.
- Even if a quote contains only one product, issue it as a multi-root policy if you intend to add additional products later.
- If you remove products from a multi-root policy until only one remains, the policy still retains its multi-root parent-child structure.