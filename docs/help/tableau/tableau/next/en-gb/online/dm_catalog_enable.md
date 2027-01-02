---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97764237ab2a8dfced0d8b4e564130a87335a6a80f2bb654ec6d360ba8df3d40
title: Enable Tableau Catalog
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3571b5dbfe8c44b2ef324ecaa756b35cf55df8e6998b9095e32988ba48c97dfc
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Enable Tableau Catalog

[Tableau Catalogue](https://help.tableau.com/v0.0/online/en-gb/dm_catalog_overview.htm) discovers and indexes all of the content on your Tableau Cloud site or Tableau Server, including workbooks, data sources, sheets, metrics and flows. (The legacy Metrics feature was retired in February 2024 for Tableau Cloud and in Tableau Server version 2024.2. For more information, see [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-gb/metrics_create.htm).) Indexing is used to gather information about the content, or metadata, about the schema and lineage of the content. Then from the metadata, Catalog identifies all of the databases, files and tables used by the content on your Tableau Cloud site or Tableau Server.

Catalog is available with the Data Management licence. For more information, see [About Data Management](https://help.tableau.com/v0.0/online/en-gb/dm_overview.htm).

In addition to Catalogue, metadata about your content can also be accessed from both the [Tableau Metadata API](https://help.tableau.com/current/api/metadata_api/en-gb/index.html) and the Tableau REST API using [Metadata Methods](https://help.tableau.com/current/api/rest_api/en-gb/REST/rest_api_ref_metadata.htm).

## Catalogue on Tableau Cloud

Catalogue is automatically enabled if your Tableau Cloud site has Data Management.

If you have Tableau Cloud Standard and upgrade to an edition that includes Data Management, a site admin must turn on Catalogue once:

1. Sign in to Tableau Cloud using your admin credentials.
2. From the left navigation pane, click Settings.
3. On the General tab, under Tableau Catalogue, tick the Turn on Tableau Catalogue box.

When your Tableau Cloud site has Data Management, the content that exists on your Tableau Cloud site is indexed. The time it takes to index the content depends on the amount of content you have. After the content is initially indexed, Catalogue monitors newly published content and other changes to assets and continues to index in the background.

If your site is downgraded to Standard, Catalogue is turned off.

## Troubleshoot Catalogue

You or your users might encounter one of the following issues when using Catalogue.

#### Timeout limit and node limit exceeded messages

To ensure that Catalogue tasks that have to return a large number of results don’t take up all system resources, Catalogue implements both timeout and node limits.

- **Timeout limit**
    
    When tasks in Catalogue reach the timeout limit, you and your users see the following message:
    
    “_Showing partial results, Request time limit exceeded. Try again later._” or TIME\_LIMIT\_EXCEEDED
- **Node limit**
    
    When tasks in Catalogue reach the node limit, you and your users see the following message:
    
    NODE\_LIMIT\_EXCEEDED