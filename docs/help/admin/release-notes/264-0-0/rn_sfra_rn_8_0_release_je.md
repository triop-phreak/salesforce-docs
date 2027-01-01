---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1213201c4f263972b23f424ac2e97bd3b817305e591c00452ce69cc7138bf09
title: SFRA 8.0
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sfra_rn_8_0_release_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sfra_rn_8_0_release_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4470d571a3476f15cf717440125a8f3fb24c9826408854d4bd1a023c39ec437c
description: The B2C Commerce Storefront Reference Architecture (SFRA) 8.0 release.
products:
  - Cross Cloud
release: "264"
---
# SFRA 8.0

The B2C Commerce Storefront Reference Architecture (SFRA) 8.0 release.

## Release Highlights

- **[Improve Storefront Accessibility with Bootstrap 5](https://help.salesforce.com/s/articleView?id=release-notes.rn_sfra_bootstrap5.htm&release=264.0.0&type=5)**  
    The SFRA 8.0.0 base cartridge has been upgraded from Bootstrap 4 to Bootstrap 5. See the SFRA repository for a merchant migration guide and the migration skill to assist with the migration.
- **[Protect Address and Payment Changes with CSRF Tokens](https://help.salesforce.com/s/articleView?id=release-notes.rn_sfra_csrf_hardening.htm&release=264.0.0&type=5)**  
    In SFRA 8.0.0, address delete, set-default address, and payment-instrument delete require a cross-site request forgery (CSRF) token. The account routes also change from GET to POST, and the token travels in the request body. Consent tracking uses the CSRF-protected ConsentTracking-SetConsent endpoint, and SFRA removes ConsentTracking-SetSession. Update callers that omit the token or still use GET, and upgrade the base cartridge with the version-aligned 8.0.0 plugin set.