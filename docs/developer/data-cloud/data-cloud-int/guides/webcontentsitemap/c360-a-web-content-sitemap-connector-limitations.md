---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58bcd82cb050655747c66f39d5d0270b67bb12068fe089f41f90d0ca9455d2d4
title: Web Content (Sitemap) Connector Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/webcontentsitemap/c360-a-web-content-sitemap-connector-limitations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-content-sitemap-connector-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27433e9da918c6347db6b1e3b65bf04904f5813f6e37420af250a05c80ed03f8
products:
  - Data 360
---
# Web Content (Sitemap) Connector Limitations

Learn about the functional limitations of the Web Content (Sitemap) connector that affect certain behaviors and outcomes.

## Some Sitemap Types Aren't Supported

- Yoast sitemaps aren't supported, see [example](https://yoast.com/sitemap_index.xml)
- Some non-XML sitemaps are not supported.

## Unsupported File Types Aren't Ingested

- HTML and PDF pages are supported.
- Supported image formats: .jpg, .jpeg, .png.
- Video and audio files (.mp3, .mp4, etc.) aren’t supported.

## URL Query Strings Aren't Supported

When parsing links, the connector automatically removes the entire query string (all text following the `?`) from the URL. This limitation applies to all pages except the root page.
As the connector removes **everything** that follows the query string `?`, any pages included in the URL following the query string are not ingested.

## Client-Side Rendering Isn't Supported

The Web Content (Sitemap) connector doesn’t support content that is dynamically rendered via JavaScript at runtime. Any content rendered in this manner isn't ingested.

## Rate Limit

The connector’s rate limit is 5 records (pages) per second. If your website doesn't support this rate limit, the connector may fail.

## Apache HttpClient Requests

The ingested site needs to allow Apache HttpClient Requests.

## General Data 360 Limitations

Learn about [Data 360's general limitations](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_limits_and_guidelines.htm&type=5) which may create issues for this specific connector.
