---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25584a314dcfd82bb62d6ddd6cd7d89ed518f0bb50d0228548376ddd66c3d188
title: Personalize Web Experiences with the Salesforce Interactions SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/personalize-web-experiences.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-web-experiences.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f1b90cb46f7e85ad0d41c0e82d1cbd6cef74d7881c516f9a259ae599cd5a525
products:
  - Salesforce Personalization
---
# Personalize Web Experiences with the Salesforce Interactions SDK

Salesforce Interactions SDK enables you to capture customer interactions on your website and send that data to Data Cloud. In Data Cloud, you can use this data to build behavior profiles for website visitors, segment audiences, or integrate that data with other Salesforce products.

You can also use the Interactions SDK to send customer interactions to Personalization as requests through the Decisioning API. Personalization processes these requests and returns personalized content that you can render and display on specific areas of your website.

To customize personalized web content, use a Handlebars with JavaScript experience template. Map decision data to substitution variables, and add lifecycle hooks to run custom JavaScript before or after content renders. See [Substitution Variables in Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.md) and [JavaScript Lifecycle Hooks for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/javascript-lifecycle-hooks-web-experience-templates.md).

The SDK uses the `SalesforceInteractions` namespace, which encapsulates its core components. Personalization extends this namespace with the `Personalization` object, providing methods and functions to interact with its features.
