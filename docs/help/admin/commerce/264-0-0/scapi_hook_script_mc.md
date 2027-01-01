---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d47db76ed30b1f5912f1265a04518e727ba4ec3c0dda192dc36526aac316b59
title: Distinguish Between OCAPI and SCAPI Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/scapi_hook_script_mc.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.scapi_hook_script_mc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c995107917e46f936de3310bdd4e704506748d97e0a6779e94a1d5379c101a2
description: Use the new method added to the dw.system.Request object to identify the SCAPI context. You can now distinguish between OCAPI and SCAPI requests in extension points (hooks). Direct access to the '_sfdc_mercury' header has been deprecated.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Distinguish Between OCAPI and SCAPI Requests

Use the new method added to the `dw.system.Request` object to identify the SCAPI context. You can now distinguish between OCAPI and SCAPI requests in extension points (hooks). Direct access to the `'_sfdc_mercury'` header has been deprecated.