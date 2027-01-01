---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3583cfd4cc22062c66ee8e2279aedf38026be37b436b308aee87c6872a641dbf
title: New Headers Allowed in dw.system.Response Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_response_headers_21_5_w9141290_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_response_headers_21_5_w9141290_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b28a20c6db30855bed8b2b149af8b925ba1d31fed1599e56c0a18e7968cea89a
description: New header options are available for dw.system.Response.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# New Headers Allowed in dw.system.Response Class

New header options are available for `dw.system.Response`.

How: You can use these additional headers in the class:

- Cross-Origin-Opener-Policy
- Cross-Origin-Embedder-Policy
- Cross-Origin-Resource-Policy
- Cross-Origin-Opener-Policy-Report-Only
- Cross-Origin-Embedder-Policy-Report-Only

The headers Cross-Origin-Opener-Policy-Report-Only and Cross-Origin-Embedder-Policy-Report-Only are allowed only in a storefront response. The report recipient can't be a B2C Commerce system.

If you write custom code that sets these headers, make sure all applicable resources are loaded for the storefront site.