---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0da16f59ae8b24a2016e52ceced626bdb8691bd02a890b8833cb04bd64d129d
title: Extract Custom Metadata from Web Content Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_web_connector_metadata_extraction.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_web_connector_metadata_extraction.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ca715763f8c71f10a2096fe994454c1af9d4a5d686c6885aeea9a9034b581e6
description: Define custom metadata fields to extract from pages crawled by the Web Crawler and Sitemap connectors. Use jQuery selectors to target HTML elements and extract text content or attributes from each crawled page.
products:
  - Cross Cloud
release: "262"
---
# Extract Custom Metadata from Web Content Connectors

Define custom metadata fields to extract from pages crawled by the Web Crawler and Sitemap connectors. Use jQuery selectors to target HTML elements and extract text content or attributes from each crawled page.

**Where:** This change applies to Data Cloud in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is generally available in July 2026.

**How:** When configuring a Web Crawler or Sitemap connector in Data Cloud Setup, go to the **Custom Metadata Extraction** section. Define one or more metadata fields by providing a name, one or more jQuery selectors, and an extraction type. Choose **Text content** to extract text inside HTML elements, or **Attribute** to extract HTML element attributes.