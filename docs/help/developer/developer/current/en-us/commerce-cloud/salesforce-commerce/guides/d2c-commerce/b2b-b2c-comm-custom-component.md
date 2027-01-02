---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36145882eb3e36ec0fad8a6fa4bdd46aaf0ff2a213f399fc8ce86757a5ff6e08
title: Build Custom Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-custom-component.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-custom-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff2c8b179b7f51edcbdd334acf7bcac432d0f51b56d24dbd8ad8b581bdbceefa
products:
  - B2B Commerce
---
# Build Custom Components

In addition to the Commerce App standard components, you can add custom components to your B2B or D2C store created with an LWR template. Custom Lightning web components (LWC) are easy to build, and they perform well in the web browser that hosts your B2B or D2C store created with an LWR template.

Build a Lightning web component by using HTML, JavaScript, and CSS. HTML provides the structure. JavaScript defines the core business logic, event handling, API calls to fetch page data, and related metadata. CSS provides the look, feel, and animation. Then deploy the component to Experience Builder with Commerce metadata. From start to finish, including deploying the component to your store, an SFDX project framework and related utilities assist you.

**note:** Your LWR-based B2B or D2C store has dozens of standard Lightning web components. Before building a custom component, review the already-built LWCs described in [LWR Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm) or, to view all the components available in your store template, see [View All Components](https://help.salesforce.com/s/articleView?id=commerce.comm_view_comps.htm).

To get started building a custom component, see [Create an SFDX Project for the Custom Component](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-create-sample-lwc-project.htm). To accelerate the development process, you can also reference the [Public Commerce LWR Library GitHub Repository](https://github.com/forcedotcom/commerce-on-lightning-components).

To bring dynamic data into a custom component, use expressions. Note that your component can be rendered multiple times as different parts of the data tree are filled in. If you have custom components that use data expressions, verify that they can handle the initial absence of data and re-render as data updates. Before attempting to use data with expressions in a component, check that the data is defined and of the correct type. For more information, see [Expressions in Commerce Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components_expressions.htm).

For guidance on specific custom components, see these topics:

- [Create a Pricing Component that Displays Discount Percentage](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-create-discount-percentage-lwc.htm)
- [Create Commerce Einstein Recommendations Components](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-create-einstein-rec-comps.htm)
- [Customize a Checkout Component for a B2B or B2C Store (LWR)](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-create-checkout-component.htm)
- [Create a Custom Payment Component](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-integrate-payment-lwc.htm)
- [LWR Sites for Experience Cloud](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/intro.htm)
- [Server-Side Rendering](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-ssr.html)
- [Commerce LWR Storefront Performance Best Practices](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-storefront-performance-best-practices.html)
