---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a386b77e49eff5104d4fca9f9b9b4f3fad64eb52e490b9b8fa9e0c256f22bab
title: Changed Connect REST API Response Bodies in Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_changed_connect_api_response_bodies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_changed_connect_api_response_bodies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b402b63950dd017e2bd9aeab01ef57e5cb5aca733ee5cb408a621e794847dfd6
description: Use these new values to review off-contract coverage details and configurator results for group census member plans.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect REST API Response Bodies in Group Benefits

Use these new values to review off-contract coverage details and configurator results for group census member plans.

Insurance Group Plans

This response body has these new properties.

- `errors`—Errors for this plan or coverage returned by the configurator.
- `productCode`—Product code returned for off-contract coverages when the contract group plan ID isn’t available.
- `uiTreatments`—UI treatments for this plan or coverage returned by the configurator.