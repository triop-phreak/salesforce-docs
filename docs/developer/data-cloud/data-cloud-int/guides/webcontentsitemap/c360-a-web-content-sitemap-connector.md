---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8d986ab98709f70d68cb4b9e391e096e3c127bc3995b1d7c02ee7c0b7adb1e2
title: Web Content (Sitemap) Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/webcontentsitemap/c360-a-web-content-sitemap-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-content-sitemap-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9620a6b2abd6c6a5b66ff87961dde6156c39cdf3a67852bdfbbd2fa2d319149
products:
  - Data 360
---
# ![Web Content (Sitemap)](https://developer.salesforce.com/media/data-cloud-int/icons/WebContentSitemap.svg '{"class": "image-icon-lg", "title": "Web Content (Sitemap)"}') Web Content (Sitemap) Connector

Use the Web Content connector to ingest your organization’s marketing, ecommerce, documentation, or other website content into Data 360. AI agents can use this content to provide reliable answers in their interactions with your users.

The Web Content connector provides two options to ingest website data.

- **Web Content (Sitemap)**: Ingest content through the website’s sitemap. Use this option if you have a sitemap.
- **Web Content (Crawler)**: Ingest content by crawling up to 8 levels of links on the website pages. Data 360 ingests content in crawling depth levels. If, for example, you start crawling at your home page URL and set the crawl depth to 1, Data 360 ingests the home page and its immediate links. If you set the crawl depth to 2, Data 360 ingests the home page, the pages it links to, and the pages those pages link to. Links outside of the website’s domain are not ingested. See the connector [documentation](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-content-crawler-connector.html).

**note:** It’s your obligation to ensure that you have the rights to the data collected using this feature. Salesforce disclaims all liability with respect to such data collected.

## Data Type(s)

- Unstructured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for ingesting data from external systems.

Supported connection method(s):

- Batch

## Government Cloud Compliance

- [FedRAMP High Only](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Prepare Your Web Content Connection (Sitemap)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-web-sitemap-content-connection.md)
2. [Set Up a Web Content Connection (Sitemap)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-a-web-content-connection-sitemap.md)
3. [Create an Unstructured Data Connection from the Web Content Sitemap](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sitemap-udlo.md)
4. [Web Content (Sitemap) Connector Troubleshooting Guide](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sitemap-troubleshooting-guide.md)
5. [Web Content (Sitemap) Connector Errors and Solutions](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-common-web-content-sitemap-errors-and-solitions.md)
6. [Web Content (Sitemap) Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-content-sitemap-connector-limitations.md)
