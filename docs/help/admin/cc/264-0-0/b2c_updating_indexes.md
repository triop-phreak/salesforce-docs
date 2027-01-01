---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4db5488ebc6345e834ef8e6f5ce3340a459bb408891b0fa3a4662349c2d2159d
title: Updating Indexes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_updating_indexes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_updating_indexes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dadc570a4f1d76062ff1ed0628eb9a386c64437a53e4b4fa241f198d1cbe1ac6
description: If you change your B2C Commerce search configuration, rebuild the appropriate index to see the changes in your storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Updating Indexes

If you change your B2C Commerce search configuration, rebuild the appropriate index to see the changes in your storefront.

Watch this video to see how to rebuild search indexes.

If you can’t watch the video in full screen, open this link in a new tab: [Rebuild Search Indexes](https://play.vidyard.com/WeAGCMnGAWyTkEqgXJpdWh).

 
| When you configure or change | rebuild THIS INDEX |
| --- | --- |
| Active data | Active data index |
| Availability information | Nothing. This update is automatic. |
| Common phrases | Product index, Content index |
| Compound words | Product index, Content index |
| Content attributes | Content index, Spelling index, Suggest index |
| Hypernym dictionary | Synonym index |
| Product attributes | Product index, Spelling index, Suggest index |
| Search redirects | Nothing. This update is automatic. |
| Search suggestions | Suggest index |
| Stop words | Product index, Content index |
| Synonym dictionary | Synonym index |

If you select more than one index to rebuild, the search indexes rebuild in the order they're listed in Business Manager by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then selecting **site** | **Merchant Tools** | **Search** | **Search Indexes**. This order is important because some search indexes rely on other indexes as input. For example, the suggest index relies on a product index, so the suggest index rebuilds only after the product index rebuild finishes.

If you rebuild multiple indexes separately, rebuild them in the order they're listed in Business Manager to make sure that your storefront reflects the correct changes.