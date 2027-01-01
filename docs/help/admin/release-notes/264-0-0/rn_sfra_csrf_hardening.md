---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88009522faa725c53cdb6a7a61247351b719a42fe7983383516cf30f5cd95e9b
title: Protect Address and Payment Changes with CSRF Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sfra_csrf_hardening.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sfra_csrf_hardening.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fb578cae8dc229b8d04f5c071a0c6f3589c895d7ba84456abcae7ace66963c7
description: In SFRA 8.0.0, address delete, set-default address, and payment-instrument delete require a cross-site request forgery (CSRF) token. The account routes also change from GET to POST, and the token travels in the request body. Consent tracking uses the CSRF-protected ConsentTracking-SetConsent endpoint, and SFRA removes ConsentTracking-SetSession. Update callers that omit the token or still use GET, and upgrade the base cartridge with the version-aligned 8.0.0 plugin set.
products:
  - Cross Cloud
release: "264"
---
# Protect Address and Payment Changes with CSRF Tokens

In SFRA 8.0.0, address delete, set-default address, and payment-instrument delete require a cross-site request forgery (CSRF) token. The account routes also change from GET to POST, and the token travels in the request body. Consent tracking uses the CSRF-protected ConsentTracking-SetConsent endpoint, and SFRA removes ConsentTracking-SetSession. Update callers that omit the token or still use GET, and upgrade the base cartridge with the version-aligned 8.0.0 plugin set.

**Where:** This change is compatible with SFRA v8.0 and later for B2C Commerce.

#### See Also

- [_GitHub_: storefront-reference-architecture](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture/blob/master)
- [_GitHub_: Bootstrap 5 Migration Guide for Storefront Reference Architecture](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture/blob/master/bootstrap-5-migration.md)