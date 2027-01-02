---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73f71eda8f093f8ac25994e230e50f0373d8094aeda27e888ac840cbc68b6498
title: IsCHTMLBrowser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_httpIsCHTMLBrowser.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_httpIsCHTMLBrowser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d539ea580d0645f4999e52aa198e31a2f8469956f1a0c0db32eff0dba9ab322c
products:
  - Marketing Cloud Engagement
---
# IsCHTMLBrowser

## Overview

Indicates whether the passed-in user agent value represents a CHTML browser. CHTML browsers, such as those found on feature phones, use a modified version of HTML to display information about smaller screens with fewer resources than smartphones. This function returns a value of true or false indicating whether the browser uses CHTML. Use this value to determine whether or not to display CHTML content.

### Syntax

IsCHTMLBrowser(1)

### Function Properties



| Ordinal | Type   |              | Description                                      |
| ------- | ------ | ------------ | ------------------------------------------------ |
| **1**   | string | **Required** | Value indicating the browser using by the device |

## Example

This sample code evaluates the provided user-agent value and returns the appropriate value depending on the browser:

```
Platform.Response.Write(Platform.Request.UserAgent);
Platform.Response.Write("
Is CHTML: ");
Platform.Response.Write(Platform.Function.IsCHTMLBrowser(Platform.Request.UserAgent));
```
