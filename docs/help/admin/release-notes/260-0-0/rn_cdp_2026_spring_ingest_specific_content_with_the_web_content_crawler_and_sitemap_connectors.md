---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8397229cad9030d08fa947c06d9169be068cb648016458700877b459d1898b3d
title: Control Website Data Ingestion with Web Content Crawler and Sitemap Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_ingest_specific_content_with_the_web_content_crawler_and_sitemap_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_ingest_specific_content_with_the_web_content_crawler_and_sitemap_connectors.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b5d2e5249aeba6b1b1c0eb39a6f18b7f9eecfacf624fddf805a70f447af9997
description: Manage and filter the data ingested from your websites with new configuration options for the Web Content Crawler and Sitemap connectors. Get enhanced flexibility to target specific page content, manage crawl scope, and avoid duplicate data.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Control Website Data Ingestion with Web Content Crawler and Sitemap Connectors

Manage and filter the data ingested from your websites with new configuration options for the Web Content Crawler and Sitemap connectors. Get enhanced flexibility to target specific page content, manage crawl scope, and avoid duplicate data.

**Where:** These configuration options are available in all editions where Data 360 is supported.

**Why:** These improvements give you fine-grained control over what gets ingested, when, and how.

- **URL Parameter Removal:** (Available in the Crawler Connector only) Remove URL parameters during ingestion to avoid duplicate content from URLs that differ only by query string.
- **Filter by Last Updated Date:** (Available in the Sitemap Connector only) Filter URLs based on their last updated date in the sitemap to ingest only recently changed content.
- **Sub-URL Ingestion Control:** (Available in the Sitemap Connector only) Configure whether the connector ingests a URL's sub-URLs or only the main URL listed in the sitemap.
- **External Domain Ingestion:** (Available in the Sitemap Connector only) Allow the ingestion of URLs whose domain doesn't match the sitemap for sitemaps that reference external domains.
- **Page Elements:** (Available in both Crawler and Sitemap Connectors) Select the HTML elements to include in ingestion, such as the header, footer, or navigation. Data Cloud automatically excludes elements such as menus, navigation bars, iframes, videos, audio, advertisements, pop-ups, and <noscript> tags.
- **Crawl Depth:** (Available in both Crawler and Sitemap Connectors) Traverse website structures more deeply with an increased maximum crawl depth of 8.

**How:** To configure these options, edit an existing Web Crawler or Sitemap connector UDLO, or select the options when creating a new connector in the UDLO configuration screen.