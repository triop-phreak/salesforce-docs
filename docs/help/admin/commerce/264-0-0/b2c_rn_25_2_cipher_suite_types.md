---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd4e6a8a6f6ea218229992dec89f745df14cd1d096415f958dbaf863eb207312
title: Manage Cipher Suite Settings via CDN-API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_2_cipher_suite_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_2_cipher_suite_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e74bfcbfb729ff73f0a464910e5011f541bc05f379faa326afd35cfb0a2c9a6
description: Customers can now retrieve and update cipher suite settings for their zones via the CDN-API, ensuring better control over security configurations. This feature allows businesses to define which TLS ciphers browsers and devices can use when connecting to their storefronts, enhancing security and compliance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Cipher Suite Settings via CDN-API

Customers can now retrieve and update cipher suite settings for their zones via the CDN-API, ensuring better control over security configurations. This feature allows businesses to define which TLS ciphers browsers and devices can use when connecting to their storefronts, enhancing security and compliance.

**Why:** The ability to manage cipher suite settings via the CDN-API addresses the need for businesses to maintain strong security practices and comply with industry standards such as PCI DSS 4.0. It provides better control over which TLS ciphers are used, ensuring that connections to storefronts are secure and performant. Cipher Suite types include:

- Modern – Best security and performance (TLS 1.2-1.3)
- Compatible – Broader browser support
- Legacy (default) – Maximum compatibility, includes weaker ciphers
- Custom – Fully configurable cipher suite selection

**How:** Use the CDN-API endpoints to programmatically get and update cipher suite settings. Refer to the API documentation for detailed instructions.

#### See Also

- [CDN Zones](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=Summary)
- [Supported Cipher Suites](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-cipher-suite-types.html)
- [getCipherSuites](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=getCipherSuites)
- [updateCipherSuites](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=updateCipherSuites)