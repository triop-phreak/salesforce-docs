---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6795a87a437d6b4198474813ee3b976e62523a0e2495bf4cd4c194bc0dc6e44d
title: MuleSoft Direct Connector Reference (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/mulesoftdirect/c360-a-mulesoft-direct-reference.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mulesoft-direct-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac0de519ccf11d8fab25de7ea7a3aa7bfc9784a961db90663752802498ece90d
products:
  - Data 360
---
# MuleSoft Direct Connector Reference (Beta)

The MuleSoft Direct connector supports various external sources and file formats for ingestion into Data 360.

## External Sources

The external sources are provided as MuleSoft application assets published to MuleSoft Anypoint Exchange. Each external source supports these file formats for ingestion.

| Source       | Supported Content Types                | Ingested format                                                        |
| ------------ | -------------------------------------- | ---------------------------------------------------------------------- |
| Confluence   | Pages                                  | HTML                                                                   |
| Google Drive | TXT, PDF, HTML, ASPX, Log, Google Docs | <ul><li>Same as source</li> <li>Google Docs converted to PDF</li></ul> |
| Sharepoint   | TXT, PDF, HTML, ASPX, Log              | Same as source                                                         |
| Sitemap      | XML                                    | Same as source                                                         |

## External Source Credentials

| Source       | Credentials                                                                                                                                               |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Confluence   | <ul><li>Your Confluence space ID</li><li>Hostname of your Confluence instance</li><li>Your Confluence username and an API token to authenticate</li></ul> |
| Google Drive | <ul><li>Your Google Drive ID</li><li>An OAuth client ID set for a web application</li></ul>                                                               |
| Sharepoint   | <ul><li>Your SharePoint Site ID</li><li>Microsoft Graph Hostname</li><li>Microsoft Tenant ID</li><li>Microsoft Entra Client ID and Secret</li></ul>       |
| Sitemap      | Access for public sitemaps that don't require authentication only                                                                                         |

## Filter Conditions for Unstructured Data Lake Object Creation

When you create unstructured data lake objects (UDLOs), you can use these filters to define the files and content you want to ingest.

| Source                   | File Name pattern (input) | Expected output                                                            |
| ------------------------ | ------------------------- | -------------------------------------------------------------------------- |
| Confluence, Google Drive | \*                        | All files                                                                  |
|                          | \*.pdf                    | Only PDF files                                                             |
|                          | [A specific word]         | Files matching [a specific word] exactly.                                  |
|                          | [A specific word]\*       | Files starting with [a specific word]                                      |
|                          | _[A specific word]_       | Files containing [a specific word]                                         |
| Sitemap                  | \*                        | Data from all URLs in Sitemap                                              |
|                          | /amf.\*                   | Data from all URLs in Sitemap with a path starting with /amf.              |
|                          | [A specific word]         | Data from all URLs in Sitemap with [a specific word]                       |
|                          | [A specific word]\*       | Data from URLs in Sitemap with a path starting with [a specific word]\*    |
|                          | _[A specific word]_       | Data from all URLs in Sitemap with a path which contains [a specific word] |
