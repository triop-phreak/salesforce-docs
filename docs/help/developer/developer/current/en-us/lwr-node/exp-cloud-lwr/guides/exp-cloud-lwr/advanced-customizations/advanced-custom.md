---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b3856a9e5111c1b4fb220c94c99737162cf017cf207709ae78f5944fc43b470
title: Add More Customizations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/advanced-customizations/advanced-custom.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-custom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5a73e480b394030975444169f510a2a6fa87a8216ee17f86fe5fbfce9c96906
products:
  - Experiences
---

# Add More Customizations

This section describes several advanced customizations, such as creating custom record components and using Apex and SOQL for search.

-   **[Create Custom Record Components](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-custom-records.md)**  


    The Build Your Own (LWR) template doesn’t include record components, but you can use the User Interface API to construct your own custom components.

-   **[Use Apex and SOQL for Search](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-custom-search.md)**  


    Create a theme layout search component that sends the user to a search results page.

-   **[Use Expressions to Add Dynamic Data to LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-expressions.md)**  


    With expressions, you can make calculations and access property values and other data from Salesforce or content from Salesforce CMS to pass into a component’s attributes. Use expressions for dynamic output or for passing values into components by assigning them to attributes.

-   **[Create a Logout Link Component](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-custom-logout.md)**  


    To log out your users, you can create a custom logout link component.

-   **[Integrate Third-Party Libraries Using the Privileged Script Tag](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-privileged-script.md)**  


    Some components within an LWR site encapsulate their elements in shadow DOM, which prevents global interaction with those components. As a result, third-party JavaScript libraries such as Google Analytics and Google Tag Manager can have trouble querying the DOM globally on an LWR site. When programmatic access to an element within the DOM is needed, you can write scripts within an `<x-oasis-script>` privileged script tag. Loading third-party libraries using this privileged script tag lets those libraries bypass any shadow DOM boundaries.


