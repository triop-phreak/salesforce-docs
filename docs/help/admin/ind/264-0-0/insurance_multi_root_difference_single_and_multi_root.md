---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 952df6795e5a792fdd3d1df58f8535d1eb6a37b545a97ad9035408c736efa38a
title: Differences Between Single and Multi Root Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_root_difference_single_and_multi_root.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_difference_single_and_multi_root.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 224a2c8ff7df52126b785036a4fafb9b558aead868dbdde124c3ea1890bfab88
description: Compare single-root and multi-root policies to understand the differences in structure, lifecycle, and product management.
products:
  - Insurance
release: "264"
---
# Differences Between Single and Multi Root Policies

Compare single-root and multi-root policies to understand the differences in structure, lifecycle, and product management.

The structural hierarchy distinguishes a multi-root policy from a single-root policy. A multi-root policy can contain one or many child policies.

Differences between single and multi root   
| Aspect | single-root policy | multi-root policy |
| --- | --- | --- |
| Policy structure | A single-root policy is a standalone policy and doesn’t have a parent policy. | A multi-root policy includes a parent policy and one or more child policies. |
| Root products | A single-root policy contains one root product. | A multi-root policy contains one or more root products. |
| Lifecycle model | A single-root policy follows the single-root lifecycle. | A multi-root policy follows the multi-root lifecycle. |
| Issuance decision | The policy follows the single-root lifecycle by default. | The policy follows the multi-root lifecycle based on the decision made at issuance. |
| Adding products later | Additional products require separate policies. | Additional products are added as child policies under the same parent policy. |
| Endorsement | Endorsement is performed on the policy. | Endorsement is performed at the parent policy level. |
| Renewal | Renewal is performed on the policy. | Renewal is performed at the parent policy level. |
| Claims | Claims are supported on the policy. | Claims are supported only on child policies. |
| Conversion | A single-root policy can’t be converted to a multi-root policy. | A multi-root policy can’t be converted to a single-root policy. |