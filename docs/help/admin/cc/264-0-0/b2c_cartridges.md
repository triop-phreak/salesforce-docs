---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03116bd3baf754ba0459622696d84f08fb4117353e5db913aa81f44ece082a89
title: SiteGenesis Cartridges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cartridges.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cartridges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b261f446673adab9597528ac317a7c71de148bb5652be6fc8986ffdc08637d4
description: A cartridge is a mechanism for packaging and deploying program code and data in B2C Commerce. You use cartridges to extend business functionality or integrate with external systems. A cartridge can deliver generic or application-specific functionality.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# SiteGenesis Cartridges

A cartridge is a mechanism for packaging and deploying program code and data in B2C Commerce. You use cartridges to extend business functionality or integrate with external systems. A cartridge can deliver generic or application-specific functionality.

Salesforce Payments is a plug-in cartridge for Salesforce Reference Architecture (SFRA). Because SiteGenesis doesn’t easily support cartridges, overlaying the Payments cartridge on SiteGenesis isn’t a feasible solution. As a workaround, add the `app_storefront_core:plug-in_commercepayments` cartridge to your cartridge path for use as a library.

Example:

```
my_sitegenesis_override:app_storefront_controllers:app_storefront_core:plug-in_commercepayments
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Adding the `app_storefront_core:plug-in_commercepayments` cartridge doesn’t work in all instances.