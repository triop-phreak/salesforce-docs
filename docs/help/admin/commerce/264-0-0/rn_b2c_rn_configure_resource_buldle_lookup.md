---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10e57b4c861c1a8bd52dbb38026e3c3bda79a54693cb1eed2e32b1c37fb29d90
title: Prioritize Resource Bundle Lookup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_configure_resource_buldle_lookup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_configure_resource_buldle_lookup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49b4b6f6cef25e5756a69f05d1ae39d06259ccb8a101e9cf89c7e699f87e8f22
description: You can now change the order of the resource bundle lookup and give priority to the WebDAV resource bundle. The default lookup first checks the resource bundle IDs of the code cartridges assigned to your site and then checks WebDAV. If you have resource bundles with the same ID in the cartridge and WebDAV, the cartridge resource bundle is always selected over the resource bundle in the WebDAV location (/webdav/Sites/Dynamic/[SiteID]/resources/) . You can now use a toggle to switch the order to check WebDAV first.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Prioritize Resource Bundle Lookup

You can now change the order of the resource bundle lookup and give priority to the WebDAV resource bundle. The default lookup first checks the resource bundle IDs of the code cartridges assigned to your site and then checks WebDAV. If you have resource bundles with the same ID in the cartridge and WebDAV, the cartridge resource bundle is always selected over the resource bundle in the WebDAV location (`/webdav/Sites/Dynamic/[SiteID]/resources/`) . You can now use a toggle to switch the order to check WebDAV first.

**How:** To turn on the Switch Resource Bundle Lookup to Dynamic WebDAV First toggle in Business Manager, select **Administration** | **Global** | **Feature Switches**.