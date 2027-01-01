---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccbe08a3796cf511529f3e8cedf15823eb056cfeda5b3f5c032ccd9ec0823928
title: Configure eCDN for Staging in Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_configure_ecdn_for_staging_in_bm.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_configure_ecdn_for_staging_in_bm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de11a944d83c508d11e9487ce96f7337ce79f9b333fccfdb47c78ac7ede6e54e
description: Starting with the 24.4 release, Business Manager will support configuring eCDN for staging environments. eCDN settings are specific to each instance (development, staging, and production), and you manage them individually. When you create a proxy zone in production, the zone doesn’t replicate a corresponding proxy zone in your development or staging instance. The new eCDN configuration feature simplifies onboarding new sites for staging instances, making it easier to mimic your production instance. Because the configuration uses the existing CDN-API, you can use either Business Manager or the API to manage your eCDN configurations.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure eCDN for Staging in Business Manager

Starting with the 24.4 release, Business Manager will support configuring eCDN for staging environments. eCDN settings are specific to each instance (development, staging, and production), and you manage them individually. When you create a proxy zone in production, the zone doesn’t replicate a corresponding proxy zone in your development or staging instance. The new eCDN configuration feature simplifies onboarding new sites for staging instances, making it easier to mimic your production instance. Because the configuration uses the existing CDN-API, you can use either Business Manager or the API to manage your eCDN configurations.

![Embedded CDN Settings Menu Selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/24_4/rn_b2c_24_4_ecdn_staging_1.png)

![Embedded CDN Settings Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/24_4/rn_b2c_24_4_ecdn_staging_2.png)

#### See Also

- [Configure the Embedded CDN (The documentation at this link will be updated when the release notes are published)](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_the_embedded_cdn.htm&language=en_US)