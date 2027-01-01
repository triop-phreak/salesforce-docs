---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87f67b842e31a7694f201984d2aab12c5a9f2a6c5f2d32c8f077f599eed02757
title: Sitemap Output in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sitemap_output.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sitemap_output.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a604a726a387b7b9319c1add8241c6559821de7b345e3f09f762b919831c3024
description: Each time the sitemap generation job runs, the result is one index file (sitemap_index.xml) and one or more actual sitemap files (sitemap_0.xml, sitemap_1.xml, ...).
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sitemap Output in B2C Commerce

Each time the sitemap generation job runs, the result is one index file (sitemap\_index.xml) and one or more actual sitemap files (sitemap\_0.xml, sitemap\_1.xml, ...).

The index file is the file that you register with the search engine. Its only purpose is to point to the actual sitemaps. The actual number of sitemap files is determined by the configurable of URLs per sitemap file (for example, 50,000) or by a maximum size of 10 MB per sitemap file, whichever condition is reached first.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Salesforce B2C Commerce indexes all variations, base products, product sets, and unsearchable products in sitemaps. Offline and unassigned products never appear in the sitemap.

## Sitemap Output Locations

Locate your sitemap on your production system for Google to index it.

To view the index file, point your browser to the following URL:

`http://<hostname>/sitemap_index.xml`

The index file includes the locations of all sitemap files. If you have difficulty seeing the sitemap\_index.xml file, make sure that you’re using a hostname set in the hostname alias. Also make sure that you’re including the full hostname and not simply the store name.