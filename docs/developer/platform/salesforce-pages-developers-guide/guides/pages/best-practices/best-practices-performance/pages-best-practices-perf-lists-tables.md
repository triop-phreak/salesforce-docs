---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a300aa11fb096c3e8b87d115dfa07861f6e41e8083aea11c0849029d0ce3f86c
title: Optimize Lists and Tables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/best-practices/best-practices-performance/pages-best-practices-perf-lists-tables.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-best-practices-perf-lists-tables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff10421db3f3624258dce76b7139d39ac71e7fa4f8947ed7cce6f708e6b7a02e
products:
  - Salesforce Platform
---

# Optimize Lists and Tables

To improve the performance of Visualforce pages with lists and tables, limit the amount of data displayed per page and reduce the number of editable fields per table. You can also implement pagination or replace an `<apex:pageBlockTable>` component with a static HTML table.

## Avoid Data Grids if Possible

Data grids are tables that display records with editable fields. Data grids frequently expand to thousands of input components on a page and exceed the maximum view state size. Large data grids result in a Visualforce component tree that processes slowly.

If your Visualforce page has a data grid:

-   Use pagination and filters.
-   To reduce the view state size, make data read-only where possible.
-   Only display essential data for a given record. Provide a link to an Ajax-based details box or to a separate details page.

## Consider Static HTML Tables

A Visualforce page with an iteration component such as `<apex:pageBlockTable>` can contain up to 1,000 items, or 10,000 items when the page is executed in read-only mode. However, page performance can sometimes decrease before this limit if `<apex:pageBlockTable>` contains an `<apex:column>` component with the rendered attribute explicitly specified.

If your Visualforce page has a large table, we recommend that you implement pagination. Alternatively, you can use a static HTML table instead of an `<apex:pageBlockTable>` component. Within the HTML table, use the `<apex:repeat>` component to iterate over an HTML row element. For an example HTML table that uses `<apex:repeat>`, see the [apex:repeat](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_compref_repeat.htm) component reference page.

**note:** Unlike `<apex:pageBlockTable>` tables, static HTML tables don’t have standard Salesforce styling.

**See Also**  


-   [Control Data Size](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-best-practices-perf-data-size.md)
-   [Pagination with a List Controller](https://developer.salesforce.com/docs/platform/controller-std/pages-controller-sosc-pagination.md)

