---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c06654d1905775381421631f63379b1edd653c7b2491f45f93e71f3e713a0bce
title: Simplify Product Migrations with Automated Image Replication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_image_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_image_replication.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71dfa2567e0acbedcd870c3a8ea89af8ecd9fa687c35b0c03efa5df5f2f695bb
description: Product images are now included when you replicate products from staging to production. Granular replication bundles internal product images in a zip file and places the images in their correct locations during the import process. Previously, product images weren't transferred, so you had to move them manually.
products:
  - Cross Cloud
release: "262"
---
# Simplify Product Migrations with Automated Image Replication

Product images are now included when you replicate products from staging to production. Granular replication bundles internal product images in a zip file and places the images in their correct locations during the import process. Previously, product images weren't transferred, so you had to move them manually.

**Where:** This change applies to B2C Commerce.

**How:** To replicate product images, in Business Manager, click App Launcher, and then select **Administration** | **Site** | **Global Preferences** | **Feature Switches**. Turn on Granular Replications Feature.

#### See Also

- [_Salesforce Help_: Replicate Products with Granular Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_replicate_products_with_granular_replication.htm&language=en_US)