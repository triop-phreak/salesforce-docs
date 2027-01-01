---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29a7d2a8337a30c8f2cf8feef9ee5be0ac213b8a2d593501b35654a64a3aadff
title: Configure Origin Rules with CDN Zone APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_configure_origin_rules_zone_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_configure_origin_rules_zone_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8dee9699e166e03549da7b9ec30f6c9a75beaa4927c31d2e5ad7a588169346e
description: Configure Phased headless rollouts of SFRA to PWA implementations with the new CDN Zone APIs. You can now migrate specific pages to a PWA origin without completely switching from SFRA to PWA. You can also create and update origin rules to direct traffic to a PWA origin.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Origin Rules with CDN Zone APIs

Configure Phased headless rollouts of SFRA to PWA implementations with the new CDN Zone APIs. You can now migrate specific pages to a PWA origin without completely switching from SFRA to PWA. You can also create and update origin rules to direct traffic to a PWA origin.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note You can use origin rules configured with the CDN Zone APIs for customer traffic that targets Salesforce Commerce Cloud or a PWA origin.

#### See Also

- [getMrtRules](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=getMrtRules)
- [createMrtRules](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=createMrtRules)
- [updateMrtRule](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=updateMrtRule)
- [updateMrtHostname](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=updateMrtHostname)
- [deleteMrtRuleset](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=deleteMrtRuleset)
- [deleteMrtRule](https://developer.salesforce.com/docs/commerce/commerce-api/references/cdn-api-process-apis?meta=deleteMrtRule)