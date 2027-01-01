---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e82600557161c9015ad7f16d37ad1950734166f807b47590ea4a12ecb098d1e
title: Keep Private LWR Pages Unavailable Until Password Setup or Reset Is Complete
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_experiences_lwr_private_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_lwr_private_pages.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e6023ebaec6ea4db4d814e85e4790a74f3e47256d9f20135fe3f7d15336e730
description: Visitors are now required to finish setting up or resetting their password before they can access private pages in an LWR site. This feature, which achieves parity with Aura sites, is enabled by default for all LWR sites, except those sites that use custom Visualforce pages for password management. In those cases, manually enable this feature.
products:
  - Cross Cloud
release: "262"
---
# Keep Private LWR Pages Unavailable Until Password Setup or Reset Is Complete

Visitors are now required to finish setting up or resetting their password before they can access private pages in an LWR site. This feature, which achieves parity with Aura sites, is enabled by default for all LWR sites, except those sites that use custom Visualforce pages for password management. In those cases, manually enable this feature.

**Where:** This change applies to [LWR sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**How:** For LWR sites that use custom Visualforce pages for password management, go to **Experience Workspaces** | **Administration** | **Login & Registration** and select **Block users’ access to private pages until they set up or reset their password**. To use Metadata API to enable this feature, update `disablePvtPagesForPwdResetInLWR` in the site’s `.network` file.

To ensure that visitors can still access custom Visualforce password-management pages after you enable this feature, make these pages public. Alternatively, use Default pages for password management.

#### See Also

- [_Metadata API Developer Guide_: Network](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_network.htm)