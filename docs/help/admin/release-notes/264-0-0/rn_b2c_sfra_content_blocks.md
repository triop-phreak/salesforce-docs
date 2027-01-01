---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce46b78a61b094094f55604a4017fbbe7e205b95b4e43ba7555c9fb89308f7e2
title: Enable Content Blocks for Site-Wide Regions in SFRA Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_sfra_content_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_sfra_content_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a2b2181523472c10e01a47c27358e34d54be8aacb871e695a58a74a38b29963
description: Use the plugin_content reference plugin to enable site-wide content blocks in your Storefront Reference Architecture (SFRA) site. Merchants add or edit a content block, such as a Promo Sale Announcement Bar, once in Page Designer, and it appears on every storefront page containing the announcement bar. Instead of recreating content that appears across the entire storefront for each individual page, merchants create the content once and apply it everywhere.
products:
  - Cross Cloud
release: "264"
---
# Enable Content Blocks for Site-Wide Regions in SFRA Storefronts

Use the plugin\_content reference plugin to enable site-wide content blocks in your Storefront Reference Architecture (SFRA) site. Merchants add or edit a content block, such as a Promo Sale Announcement Bar, once in Page Designer, and it appears on every storefront page containing the announcement bar. Instead of recreating content that appears across the entire storefront for each individual page, merchants create the content once and apply it everywhere.

**Where:** This change applies to B2C Commerce storefronts built on SFRA.

**How:** The plugin is a reference implementation for a base SFRA deployment. It includes these items:

- An embedded header component, `commerce_layouts.header`, with the component ID `sfra-header`. Its `announcement` region hosts the Campaign Banner.
- Header templates that render the embedded header in place of the old header banner and the `headerbanner` Page Designer region.
- Campaign Banner updates: a Bootstrap `btn-close` close button, focus handling after a shopper dismisses the banner, and a late-reveal observer.
- A `componentWrapper` override that resets the Campaign Banner dismissal state in the Page Designer editor.

For installation steps, check out the [plugin\_content](https://github.com/SalesforceCommerceCloud/plugin_content) GitHub repository.