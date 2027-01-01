---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a7543c860f92220b828e8f1a59d24aa24c4f30d722682c9d8dc85c8c63fd0f8
title: Sitemap Topology in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sitemap_topology.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sitemap_topology.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03161c305a6b179618b8dd5cc2924263e753063aa3dce43a87c1819673ae6606
description: To include your site in its search results, Google uses a googlebot to crawl your site. Google knows what pages are new in your site using the sitemap you provide. When Google requests the sitemap, the SiteMap pipeline in your application serves the sitemap to Google, using the SendGoogleSiteMap pipelet.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sitemap Topology in B2C Commerce

To include your site in its search results, Google uses a googlebot to crawl your site. Google knows what pages are new in your site using the sitemap you provide. When Google requests the sitemap, the SiteMap pipeline in your application serves the sitemap to Google, using the SendGoogleSiteMap pipelet.

![SEO Overview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_search_engine_optimization_slide_5.gif)

The sitemap is composed of one index file (`sitemap_index.xml`), and one or more actual sitemap files (`sitemap_0.xml, sitemap_1.xml, ...`).

The index file is the file that you register with the search engine, which contains the locations of all sitemap files. Its only purpose is to point to the actual sitemaps. The actual number of sitemap files are determined by the configurable URLs per sitemap file (for example, 50,000) or by a maximum size of 10 MB per sitemap file, whichever condition is reached first.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The SendGoogleSiteMap pipelet can be used to serve any search engine request for your sitemap.

The googlebot indexes your site, which tells Google exactly what information is included on each page. The googlebot uses the robots.txt file to determine what parts of the site to index. Googlebots don't index parts of your site disallowed by the robots.txt file, even if the URLs are included in your sitemap.

Generate a robots.txt file using the Google Webmaster tools and use it across several sites. You can also generate the robots.txt file in Business Manager and serve it to crawlers per site.