---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 781af9be36aeace4f571d8f503f3be9ce66a0d812d2b9f0654475db9d4995141
title: Choosing an Architecture for Visualforce Pages in the Salesforce Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-approaches.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-approaches.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee86baf31d3d388387883bcceb92477636ba25ea642897cfbcfd817ab5ddd032
products:
  - Salesforce Platform
---

# Choosing an Architecture for Visualforce Pages in the Salesforce Mobile App

There are several ways to design and structure Visualforce pages, each with different trade-offs with respect to development time, developer skill required, and how thoroughly you want your custom functionality to match the Salesforce mobile app.

Use one of the following approaches for the structure of your pages:

-   [Standard Visualforce Pages](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-approaches-standard.md)
-   [Mixed Visualforce and HTML](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-approaches-mixed.md)
-   [JavaScript Remoting and Static HTML](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-approaches-remoting.md)

-   **[Standard Visualforce Pages](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-approaches-standard.md)**  


    Normal Visualforce pages render well on mobile browsers, and can be used as-is, with a modest reduction of the user experience compared to mobile-optimized Web pages. Pages display as they would on the full Salesforce site, and won’t visually match other Salesforce app features.

-   **[Mixed Visualforce and HTML](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-approaches-mixed.md)**  


    Combine Visualforce tags for form elements and output text with static HTML for page structure to create mobile-friendly pages that more closely match the visual design of the Salesforce mobile app. For mobile-only pages, you can quickly convert an existing Visualforce page, but this doesn’t work as well for pages that are used in both the Salesforce mobile app and the full Salesforce site.

-   **[JavaScript Remoting and Static HTML](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-approaches-remoting.md)**  


    Combine JavaScript remoting and static HTML to offer the best user experience, with the best performance and user interface match to the Salesforce mobile app. This architecture avoids most Visualforce tags in favor of rendering page elements in JavaScript. This option requires the most developer expertise, and can take a little longer to set up than standard Visualforce or mixed Visualforce and HTML. Use the Salesforce Mobile Packs for a fast start and to work with the very latest in mobile Web application technology.


