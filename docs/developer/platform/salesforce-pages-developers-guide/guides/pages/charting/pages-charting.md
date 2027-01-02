---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 225eca317d76ed37c381eacea7d2762bbc6650501b93e2cfb90f07a0ba7aefd0
title: Visualforce Charting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/charting/pages-charting.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-charting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50fece930777c3049ad4996faae1a3ef0efdb59d735987a27831fd456bcda563
products:
  - Salesforce Platform
---

# Visualforce Charting

Visualforce charting is a collection of components that provide a simple and intuitive way to create charts in your Visualforce pages and custom components.

## What is Visualforce Charting?

Visualforce charting gives you an easy way to create customized business charts, based on data sets you create directly from SOQL queries, or by building the data set in your own Apex code. By combining and configuring individual data series, you can compose charts that display your data in ways meaningful to your organization.

Visualforce charts are rendered client-side using JavaScript. This allows charts to be animated and visually exciting, and chart data can load and reload asynchronously, which can make the page feel more responsive.

## Why Would You Use Visualforce Charting?

Use Visualforce charting when the standard Salesforce charts and dashboards are insufficient, or when you wish to compose custom pages that combine charts and data tables in ways that are more useful to your organization.

## Alternatives to Visualforce Charting

Salesforce provides a number of dashboards and reports, which support a variety of business charts. These charts can be simpler to create and customize because they do not require programming in Visualforce or Apex.

Visualforce charting is designed to be flexible, but also easy to use. It offers variations on bar, line, area, and pie charts commonly used in business graphics, as well as radar, gauge, and scatter charts for more specialized charting. If you need different chart types, or want to add advanced user or page interactions, you might want to investigate using a JavaScript charting library instead. This is more work, but allows greater customization. [Using JavaScript in Visualforce Pages](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/javascript/pages-javascript-intro.md#using-javascript-in-visualforce-pages) provides more information about how to use JavaScript libraries with Visualforce.

