---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5769f40da9721b953fd5774b6d96fe8b146672719dba688cf5e2db26fa9a584f
title: Search Result Layouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-search-layouts.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-search-layouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ec5bd7fac871b01bd3ff64ebc0a69ba02c4f501ad08d158a73831f4d974c66b
products:
  - Salesforce Platform
---

# Search Result Layouts

Returns search result layout information for the objects in the query string. For each object, this call returns the list of fields displayed on the search results page as columns, the number of rows displayed on the first page, and the label used on the search results page.

This call supports bulk fetch for up to 100 objects in a query.

## Syntax

**URI:** `/services/data/vXX.X/search/layout/?q=commaDelimitedObjectList`

**Formats:** JSON, XML

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Response format**

|Property|Type|Description|
|--------|----|-----------|
|`field`|String|Object and field name formatted with a period separating. For example: `Account.Name`.|
|`format`|String|The type of date field, such as the date only or date and time. Only date related types are specified; otherwise, `null`.|
|`label`|String|Name as it appears to users|
|`name`|String|API name|

## Example

See [Get Search Result Layouts for Objects.](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-retrieve-search-layouts.md)

