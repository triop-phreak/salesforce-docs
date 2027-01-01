---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 340d083bfc76b40860fdcc56808e67fb9a6df395ff46f7bcdf5428f6a4421d85
title: SOAP API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_soap.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_soap.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1707a7cddfc42fe41ef84c69a3c6caa3a4e0846c8d6025e489710db237b4c8fa
description: These calls are new, changed, or deprecated in REST API version 67.0.
products:
  - Cross Cloud
release: "262"
---
# SOAP API

These calls are new, changed, or deprecated in REST API version 67.0.

## Changed Calls

login()

`login()` is unavailable in API version 65.0 and later. `login()` returns an HTTP status code of 500 and the exception code `UNSUPPORTED_API_VERSION` in API version 65.0 or later.