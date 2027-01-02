---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 050b8884f3a3b61b56684d42f12b4e11fc2b1da5aa196f4d23ec45ef13ea3f7d
title: Enable Tableau Catalog
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/en-us/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad6ed1708f64412ad4a70ef4844a922737cc24ad57b9631bdc5334fb145fb875
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Enable Tableau Catalog

[Tableau Catalog](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm) discovers and indexes all of the content on your Tableau Cloud site or Tableau Server, including workbooks, data sources, sheets, metrics, and flows. (The legacy Metrics feature was retired in February 2024 for Tableau Cloud and in Tableau Server version 2024.2. For more information, see [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-us/metrics_create.htm).) Indexing is used to gather information about the content, or metadata, about the schema and lineage of the content. Then from the metadata, Catalog identifies all of the databases, files, and tables used by the content on your Tableau Cloud site or Tableau Server.

Catalog is available with the Data Management license. For more information, see [About Data Management](https://help.tableau.com/current/online/en-us/dm_overview.htm).

In addition to Catalog, metadata about your content can also be accessed from both the [Tableau Metadata API](https://help.tableau.com/current/api/metadata_api/en-us/index.html) and the Tableau REST API using [Metadata Methods](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm).

## Catalog on Tableau Cloud

Catalog is automatically enabled if your Tableau Cloud site has Data Management.

If you have Tableau Cloud Standard and upgrade to an edition that includes Data Management, a site admin must turn on Catalog once:

1. Sign in to Tableau Cloud using your admin credentials.
2. From the left navigation pane, click Settings.
3. On the General tab, under Tableau Catalog, select the Turn on Tableau Catalog check box.

When your Tableau Cloud site has Data Management, the content that exists on your Tableau Cloud site is indexed. The time it takes to index the content depends on the amount of content you have. After the content is initially indexed, Catalog monitors newly published content and other changes to assets and continues to index in the background.

If your site is downgraded to Standard, Catalog is turned off.

## Troubleshoot Catalog

You or your users might encounter one of the following issues when using Catalog.

#### Timeout limit and node limit exceeded messages

To ensure that Catalog tasks that have to return a large number of results don’t take up all system resources, Catalog implements both timeout and node limits.

- **Timeout limit**
    
    When tasks in Catalog reach the timeout limit, you and your users see the following message:
    
    “_Showing partial results, Request time limit exceeded. Try again later._” or TIME\_LIMIT\_EXCEEDED
- **Node limit**
    
    When tasks in Catalog reach the node limit, you and your users see the following message:
    
    NODE\_LIMIT\_EXCEEDED