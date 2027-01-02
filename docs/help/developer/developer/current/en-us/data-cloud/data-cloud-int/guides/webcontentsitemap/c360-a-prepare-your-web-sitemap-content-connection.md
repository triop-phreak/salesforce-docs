---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04c1103e9345a2d1271337486d637dcd9857175924b9a40f3d5d7c667622543f
title: Prepare Your Web Content Connection (Sitemap)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/webcontentsitemap/c360-a-prepare-your-web-sitemap-content-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-web-sitemap-content-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8bc24ae336491cf824f53274bd971f86c8d37b2acc86e3c82b5ae9750b54496
products:
  - Data 360
---
# Prepare Your Web Content Connection (Sitemap)

To set up a website content connection with Data 360, you need to provide some details. Gather this information before you get started.

## Website Authentication Details

Prepare the authentication details for the website you want to ingest.

1. **Website**: Identify the website you want to ingest.
2. **Authentication Method**: Determine the website authentication method. If your website is accessible to anyone, you don’t need to provide any credentials. However, if your website uses basic authentication, get a username and password, and ensure that the user associated with the username has the necessary access to the content you want to ingest, as the connector gets the same access permissions as this user.
3. **User Agent**: If your website requires a specific user agent, prepare the required string.

## Ingested Website Content

Decide what content to include in the ingestion.

1. **Sitemap URL**: Get a valid URL of an XML sitemap ending with /sitemap.xml (for example: `https://help.yourdomain.com/sitemap.xml`). Data Cloud also supports URLs for Gzip-compressed XML sitemaps.
2. **Ingested Pages**: To ingest specific web pages, prepare a regular expression that matches the pages that you want to ingest. For example, if you enter ._/content/._, all pages under the starting URL that include /content/ in their URL path are included. If you don’t specify any included pages, all pages under the sitemap URL are included.

**Example**

Instead of manually listing every URL you want to include in the ingestion, you can use a regular expression (regex) that includes URLs with specific text or structure patterns.

- For URLs containing the text “support-content”, use the regular expression `.*support-content.*`. This includes any URLs containing the specified text, regardless of what comes before or after it.
- For URLs containing the path “/support/content/”, use the regular expression `.*\/support\/content\/.*`. This includes any URLs containing the specified path, regardless of what comes before or after it.

3. **Included Page Elements**: To ingest specific page elements, prepare a CSS selector to specify which HTML element to include. By default, the body page element, representing the content of the HTML page, is included.

**tip:** To extract a CSS selector, use your browser’s dev tools to inspect a page, find the HTML element you want to ingest, right-click it, and then from the menu, click **Copy** > **Copy selector**.

## Next Step

- [Set Up a Web Content Connection (Sitemap)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-a-web-content-connection-sitemap.md)
