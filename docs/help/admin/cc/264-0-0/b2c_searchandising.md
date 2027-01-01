---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0aa0d603dc30a267874f38fe6ce33e9441ba21e482ba67dec580bfe62ae3cc7f
title: Searchandising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_searchandising.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_searchandising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e7b08a887fb7920bfdfc967553221f691e5b0a67d6236386b751037e598dc6a
description: Configure sorting rules to rank search results, based on an analysis of active data metrics. The sorted search results appear on your B2C Commerce storefront's result pages.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Searchandising

Configure sorting rules to rank search results, based on an analysis of active data metrics. The sorted search results appear on your B2C Commerce storefront's result pages.

For example, import product review data and create rules that show the best rated products at the top of search results. You can also create custom code to show sorted search results in promotional slots.

Use Business Manager to define customer sorting options and associate them with sorting rules. For example, your storefront offers sorting options such as _Price Low-High_ and _Bestselling_. Define the rules that set the behavior of these options through Business Manager.

You can also define different sorting rules for specific categories. For example, you want to sort products with low availability at the top of the search results in the Clearance section to clear out seasonal items. Create a new sorting rule based on product availability and assign it as the default category sorting rule for Clearance items.

Test active data sorting rules regularly to make sure they continue to meet your requirements.