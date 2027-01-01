---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34f9048c6f9ca2d129202072a123b6e4a6817e31217db5a5460afef6ada7cfe3
title: Updates To OCAPI and SCAPI APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_6_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55577c908c047aa0422c66a07e5fd157358c1ab8e1ed46eb0dbe3335a86aaa8f
description: This release introduces several enhancements to the Open Commerce API (OCAPI) and the Storefront Commerce API (SCAPI) to improve performance, and enhance developer experience.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Updates To OCAPI and SCAPI APIs

This release introduces several enhancements to the Open Commerce API (OCAPI) and the Storefront Commerce API (SCAPI) to improve performance, and enhance developer experience.

**OCAPI Updates:**

- The Data API `GET customer_lists` resource now returns customer list preferences.
- The Data API `system_object_definitions` and `custom_object_definitions` APIs no longer allow changing the read-only attribute `value_type`. When you try to change the `value_type` attribute via a PATCH OCAPI request, the OCAPI fault `AttributeDefinitionPropertyReadOnlyException` is returned.

**SCAPI Updates:**

- Access SCAPI request logs in the LogCenter instance for each realm. Log information includes:
    - Error log messages for events that occur when requests cannot be processed, for example: missing data, faulty requests, or failed authentication.
    - Log messages for http responses that are in the server error range 500-599.
    - To view the logs In LogCenter, select scapi for the Service Type filter.