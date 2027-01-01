---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c2c353c9f9a31f54ea99749682ce09a07aab10de1a5f88001e99218523069df
title: Multiple Price List Entries and Price Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_multiple_price_list_entries_and_price_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_multiple_price_list_entries_and_price_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e34342731f9b87992759fa8347bf8c654723f8c9b1bb86ca21e3e60f51bdbfe
description: You can build pricing changes using multiple price list entries that are assigned to a single product with different effectivity dates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Multiple Price List Entries and Price Changes

You can build pricing changes using multiple price list entries that are assigned to a single product with different effectivity dates.

Product pricing models can be designed to change over time, rising or falling as dictated by business or marketing plans.

![Product pricing models](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/pricing_models.jpg)

In this example, the B2C Price List has four price list entries, which enables the price to fall according to the schedule specified by the product marketing plan.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/multiple_price_list_entries.jpg)

If there's a gap between the effectivity dates of your price list entries, the product doesn't display in the product list of the Industries CPQ Cart during that time period.

In the Industries CPQ Cart, pricing is always applied as of the current date.