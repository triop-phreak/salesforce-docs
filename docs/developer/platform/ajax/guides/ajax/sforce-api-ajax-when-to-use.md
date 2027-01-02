---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6d9c6e3fdf1b9b9c4af456eb16d1c4e2bdffdd143c011fd3e9ec328f5c51d10
title: When to Use the AJAX Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-when-to-use.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-when-to-use.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e37fa2fab8f3d59c529fcc5fff46b6d23d50e9b163781846ab4ea02d497c4acb
products:
  - Salesforce Platform
---

# When to Use the AJAX Toolkit

For best performance, use the AJAX Toolkit when working with small amounts of data.

Because information is delivered via a browser, AJAX works best with relatively small amounts of data (up to 200 records, approximately six fields with 50 characters of data each). The larger the data set returned, the more time it will take to construct and deconstruct a SOAP message, and as the size of an individual record gets larger, the impact on performance becomes greater. Also, as more HTML nodes are created from the data, the potential for poor performance increases. Because browsers are not efficient, careful consideration needs to be given to browser memory management if you intend to display a large amount of data.

The following are examples of appropriate uses:

-   Display or modify a single record.
-   Display two or three fields from many records.
-   Perform one or more simple calculations, then update a record.

The following are examples of scenarios that require case-by-case analysis:

-   Update more than 200 records.
-   Update records that are unusually large. For example, what happens if the user clicks the browser stop button?
-   Recalculate a complex value for more than 200 records.

An example of inappropriate usage is providing a sortable grid of many records. This would require too much processing time, and browser rendering would be too slow.

-   **[AJAX Toolkit Support Policy](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-support-policy.md)**  


    The current release of the AJAX Toolkit is the only version that receives bug fixes and enhancements. When a new version is released, the previous version continues to be available, but is not supported.

-   **[Other Resources](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-other-resources.md)**  

-   **[AJAX Typographical Conventions](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-typographical-conventions.md)**  

-   **[Sample Visualforce Page Using the AJAX Toolkit](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-vf-sample.md)**  


    This example demonstrates using the AJAX Toolkit in a Visualforce page.


