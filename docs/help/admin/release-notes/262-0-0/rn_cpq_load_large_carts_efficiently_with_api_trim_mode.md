---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64a26341f8cd239d03e877211930aaa47afd51cae5476e12f087aeb8255bb9e4
title: Load Large Carts Efficiently with API Trim Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cpq_load_large_carts_efficiently_with_api_trim_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_load_large_carts_efficiently_with_api_trim_mode.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2e7ebee19eaf63abad3f25c66da5e49619b023f5b2f09e8959b6140fa8592fc
description: Enhance large-cart data processing with the updated GetCartItems API, featuring in the API Trim Mode. You can conveniently choose the desired fields to show in the orders, quotes, or opportunities. By reducing metadata and simplifying pricing logs, the new Get Cart Items API optimizes memory and CPU usage to prevent heap size failures, so even massive cart payloads can process reliably. Sales reps get an effective experience while interacting with large-scale bundles and complex configurations.
products:
  - Cross Cloud
release: "262"
---
# Load Large Carts Efficiently with API Trim Mode

Enhance large-cart data processing with the updated GetCartItems API, featuring in the API Trim Mode. You can conveniently choose the desired fields to show in the orders, quotes, or opportunities. By reducing metadata and simplifying pricing logs, the new Get Cart Items API optimizes memory and CPU usage to prevent heap size failures, so even massive cart payloads can process reliably. Sales reps get an effective experience while interacting with large-scale bundles and complex configurations.

**Where:** This change applies to Classic and Lightning Experience in all editions with the Communications, Media, and Energy & Utilities managed package.

**Who:** This feature is available to users with the Industries CPQ license and the necessary permissions to configure and use Standard Cart APIs.

**How:** From the CPQ Configuration Setup, add the Configuration Name as GCITrimMode and set its value to True.