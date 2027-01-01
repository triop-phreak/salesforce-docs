---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 233d3e238bef4ca0384c131f1eb8b0e6a265045580da9fcab88888195798f122
title: Support for Additional Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_additional_fields_support_multiroot_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_additional_fields_support_multiroot_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fc65b89e8ecee162532fd0460f2286c21c8e0790b830baff064013ea2e9001c
description: Use the additional fields option to include custom fields or override Quote fields in both parent and child multiroot policies.
products:
  - Insurance
release: "264"
---
# Support for Additional Fields

Use the additional fields option to include custom fields or override Quote fields in both parent and child multiroot policies.

- You can include additional fields as an option in the `InsPolicyService.createMultiRootPolicy` and `InsPolicyService.createMultiRootPolicyVersion` services.
- You can use ‌the `additionalFields` option to add fields that aren’t part of the Quote object, including custom fields or Quote fields that you want to override.
- Additional fields are supported for both parent and child policies at the root policy level.
- The `additionalFields` option updates fields only at the Insurance Policy object level.
- The parent multiroot policy uses the MULTI\_ROOT\_PARENT\_POLICY as an identifier in the `additionalFields` JSON structure.
- The child policy uses the product code as an identifier for the product in the `additionalFields` JSON structure.