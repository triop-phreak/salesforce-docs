---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56c49125af48d483888f6916f537c1354d7e33e6b2f6653ec5e45a3de8d11b39
title: Check for Customization with SCAPI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_check_for_customization_with_scapi.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_check_for_customization_with_scapi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a29e24c826bfd81dce6bf597fd3b8f542f2feb65014c4620aa04a9da8872c4c
description: Two new SCAPI response headers are available to check for custom requests and resulting hook execution errors.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Check for Customization with SCAPI

Two new SCAPI response headers are available to check for custom requests and resulting hook execution errors.

1. `sfdc_customization`–indicates whether customization has been applied during the request execution. Currently, the only possible value for the header is “HOOK”, which indicates that a hook execution was registered.
2. `sfdc_customization_error`–if the value is “1", an error occurred within a hook execution.