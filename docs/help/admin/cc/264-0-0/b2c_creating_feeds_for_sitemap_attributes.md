---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b679901429fcf530b118cbdb5fdb0370c62dc84af9cd621f7799804a36289177
title: Feeds for Sitemap Attributes in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_feeds_for_sitemap_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_feeds_for_sitemap_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faf5e18c6c3ca81c97d500a2e8e40191598f6cd2a5b393b44d3dfe8a27b1cd6e
description: Populate sitemap attribute values through the catalog and content import feeds, which let you set values for sitemap attributes of products and content respectively. You can also use a custom import pipeline to create and populate the attributes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Feeds for Sitemap Attributes in B2C Commerce

Populate sitemap attribute values through the catalog and content import feeds, which let you set values for sitemap attributes of products and content respectively. You can also use a custom import pipeline to create and populate the attributes.

The sitemap attributes Change Frequency, Priority, and Inclusion Status are represented in the import/export XML schema of the catalog.xsd and library.xsd.

Salesforce recommends that you automate the creation of the values for sitemap attributes, so that you don't need to manually enter them for each category or product. Because content items are rarely imported, attribute values are entered manually for them.