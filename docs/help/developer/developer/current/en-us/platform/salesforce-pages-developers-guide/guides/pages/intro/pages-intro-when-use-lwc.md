---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6acfe1cba50b844a7c0a31734b18f2b737e123330fcac87c8ebaf8de66d04be4
title: Why Should I Use Lightning Web Components instead of Visualforce?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/intro/pages-intro-when-use-lwc.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-intro-when-use-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56a7ef484fdfc1e4d51621e13d3ff13c21c89952cd5794e8361e7a8adfc14a5e
products:
  - Salesforce Platform
---

# Why Should I Use Lightning Web Components instead of Visualforce?

For new development, Salesforce recommends using Lightning Experience low-code tools and Lightning web components over Visualforce for the most modern, performant, and responsive functionality. Lightning Platform provides various ways for advanced administrators and developers to build custom functionality, and it supports newer, complex business processes that aren’t available with Visualforce.

If you have existing Visualforce components, converting them to Lightning web components provides an opportunity to refine and improve your apps. Take time to evaluate the overall design and usability of each component and its equivalent. Work with your designer to choose the best way to align your components with the modern look and feel of the Lightning Experience user interface. For inspiration and some sample code, see the component blueprints provided in the [Lightning Design System](https://www.lightningdesignsystem.com).

As you begin developing Lightning web components, decide when to reuse a Visualforce page within Lightning Experience and when to rebuild it as a Lightning web component. Consider rebuilding when you want:

-   A more engaging and responsive user experience.
-   Support for the latest [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/standards-guidelines/).
-   An experience that’s easy to optimize for multiple device form factors.
-   Better performance in your app.

## Lightning Web Components

Lightning web components are custom HTML elements built using HTML and modern JavaScript. They use core [Web Components](https://github.com/w3c/webcomponents/) standards and provide only what’s necessary to perform well in browsers supported by Salesforce. Because they’re built on code that runs natively in browsers, Lightning web components are lightweight and deliver exceptional performance.

-   **[Standard Visualforce Components and Base Lightning Web Components Side by Side](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-intro-vf-lwc-side-by-side.md)**  


    Use this table to find the equivalent base Lightning web component for a specific standard Visualforce component.


**See Also**  


-   [*Salesforce Developers Blog:* New Resources for Moving from Visualforce to Lightning Web Components](https://developer.salesforce.com/blogs/2020/07/new-resources-for-moving-from-visualforce-to-lightning-web-components.html)
-   [*Trailhead:* Migrate from Visualforce to Lightning Web Components](https://trailhead.salesforce.com/en/content/learn/trails/migrate-from-visualforce-to-lightning-web-components)
-   [*Trailhead:* Migrate from Aura to Lightning Web Components](https://trailhead.salesforce.com/en/content/learn/trails/migrate-from-aura-to-lightning-web-components)

