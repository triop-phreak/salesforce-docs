---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 685d65903098b058db4808bf15cb7042dc5e041fcb950df91d643d557a180b54
title: Multi-Select Attribute Search Refinements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_multi_value_search_refinements.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_multi_value_search_refinements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff419176fa1d922e04e10e1633494e4ddae341400b1c65ba53fab3945329be9c
description: In B2C Commerce, set up search refinements that enable your customers to select multiple attribute refinement options at once, instead of one value at a time. Customers can select multiple brands that they want to consider. Selecting one brand option immediately limits the search result to that brand, but keeps the other brand options in the user interface to allow broadening of the search result.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Multi-Select Attribute Search Refinements

In B2C Commerce, set up search refinements that enable your customers to select multiple attribute refinement options at once, instead of one value at a time. Customers can select multiple brands that they want to consider. Selecting one brand option immediately limits the search result to that brand, but keeps the other brand options in the user interface to allow broadening of the search result.

The B2C Commerce multi-value search refinement functionality currently supports drill-down on five different refinement attributes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Only a developer can implement this functionality. The SiteGenesis application implements this feature in the `productsearchrefinebar.isml` template, which is located in the SiteGenesis Storefront Core cartridge in _default\\search\\components._