---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e085e3f6cc1e3cc9c9695bbf4394ea2f1a87d74ed3932118568325d07457ee3f
title: Programmatic Navigation Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/navigation/navigation-programmatic-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/navigation-programmatic-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12c8f55324a72b6ce627eeea44ed1281dc8a46df7cff262c8615a2d73ba4279f
products:
  - Mobile App
---

# Programmatic Navigation Actions

Some features require more complicated navigation designs. For the most complete control of your user interface and navigation scheme, define navigation actions using JavaScript.

In Lightning web components, navigation actions are built using the navigation service, provided by the [`lightning/navigation`](https://developer.salesforce.com/docs/component-library/bundle/lightning-navigation/documentation) module. See [Navigate to Different Page Types](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_navigate_page_types) in the _Lightning Web Components Developer Guide_ to get started.

This module is supported for use in LWC Offline-enabled mobile apps. Each different Salesforce mobile app has different features, and each implements support for the navigation service independently. As a consequence, there are some differences in available and supported navigation actions. See the documentation for your specific mobile apps for more details.

- **[Navigation Actions in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/guide/navigation-programmatic-actions-sapp.md)**


    Use these supported programmatic navigation actions in your Lightning web components intended for use in Salesforce Mobile App Plus.

- **[Navigation Actions in the Field Service Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/guide/navigation-programmatic-actions-field-service.md)**


    Use these supported programmatic navigation actions in your Lightning web components intended for use in the Field Service Mobile app.

- **[Common Navigation Actions](https://developer.salesforce.com/docs/platform/mobile-offline/guide/navigation-programmatic-actions-common.md)**


    These common navigation actions aren’t specific to Salesforce. Depending on your situation, use the LWC navigation service, or in some special cases use standard JavaScript code techniques.

**See Also**

- [_Lightning Web Components Developer Guide:_ Basic Navigation](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-basic.html)
- [_Lightning Web Components Developer Guide:_ Navigate to Different Page Types](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-page-types.html)
- [_Lightning Web Components Developer Guide:_ PageReference Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-page-reference-type.html)
