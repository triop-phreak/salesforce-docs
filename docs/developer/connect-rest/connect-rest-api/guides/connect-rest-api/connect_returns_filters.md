---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d816381f6989987192849156b8343b425be796fbd581ea3d212569ac4de54a9a
title: Specify Response Sizes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/connect_returns_filters.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_returns_filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 613ce4696cf69846262a5ef96e585e088f2aca4020762d7225e2528baa84afeb
products:
  - Salesforce Platform
---

# Specify Response Sizes

Use filter parameters to return only the data the application needs. To specify the response size by group (big, medium, or small), use `filterGroup` as a request parameter or in a request body. In addition, to exclude or include specific properties, use either `exclude` or `include` as a request parameter or in a request body.

**important:** To exclude or include properties, use a path to select a node. To find the path, make a request to the resource and ask for an XML response instead of JSON. The XML includes node names and JSON doesn’t. To request an XML response, append **.xml** to the resource, for example `/services/data/v69.0/chatter/feeds/record/a07B00000079vKZIAY/feed-elements.xml`. Copy the XML into a file and open it in a browser or an IDE that generates an XML tree. Identify the path to the node you want to include or exclude and use it in your request: `/services/data/v69.0/chatter/feeds/record/a07B00000079vKZIAY/feed-elements.xml?exclude=/elements/feedElement/actor`.

- **[filterGroup](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_filter_groups.md)**  
  Use the `filterGroup` parameter in a request URL or in a request body to specify whether to return a small, medium, or big group of properties. The `filterGroup` property is available in API version 29.0 and later.
- **[exclude](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_exclude.md)**  
  To exclude specific properties from a response body, use the `exclude` request parameter. The `exclude` parameter is available in API version 27.0 and later.
- **[include](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_include.md)**  
  To limit the response body to specific properties, use the `include` query string parameter.
