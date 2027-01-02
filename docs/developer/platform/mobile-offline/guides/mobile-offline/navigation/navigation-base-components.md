---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d55130f4a2d7a815229908d0f1a9663739edd5c9924dda0576066b788ce97f27
title: Base Components with Built-In Navigation Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/navigation/navigation-base-components.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/navigation-base-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5178b8fc076e1e8221e419bb1e81bde9b0ac62e1a99d43f394e2f42f5aa0f85c
products:
  - Mobile App
---

# Base Components with Built-In Navigation Actions

Use base components that have automatic or built-in navigation actions.

The following base components support adding navigation controls to your own components. These components provide ways to open another page, or otherwise perform URL-based actions. You supply the URL, or text containing linkable items, and the component takes care of the rest.

| Base Component                  | Details                                                                                         |
| ------------------------------- | ----------------------------------------------------------------------------------------------- |
| `lightning-breadcrumb`          | Behaves like a hyperlink if a URL is provided via the `href` attribute.                         |
| `lightning-carousel-image`      | Behaves like a hyperlink if a URL is provided via the `href` attribute.                         |
| `lightning-click-to-dial`       | Displays a formatted phone number as click-to-dial enabled or disabled for Open CTI and Voice.  |
| `lightning-formatted-address`   | Displays a formatted address with a link to the given location on Google Maps.                  |
| `lightning-formatted-email`     | Displays an email as a hyperlink with the `mailto:` URL scheme.                                 |
| `lightning-formatted-phone`     | Displays a phone number as a hyperlink with the `tel:` URL scheme.                              |
| `lightning-formatted-rich-text` | Creates hyperlinks in rich text automatically for linkable text and email addresses.            |
| `lightning-formatted-text`      | URLs and email addresses are displayed as hyperlinks when you specify the `linkify` attribute.  |
| `lightning-formatted-url`       | Displays a URL as a hyperlink.                                                                  |
| `lightning-pill`                | Behaves like a hyperlink if a URL is provided via the `href` attribute.                         |
| `lightning-vertical-navigation` | Behaves like a hyperlink if a URL is provided via the `href` attribute.                         |

**note:** Some of these components have limitations when used in an offline-enabled mobile app. See [Base Components Support](https://developer.salesforce.com/docs/platform/mobile-offline/considerations/considerations-base-components-support.md) for details.

There are additional base components that can have navigation actions attached to them, such as buttons and tabs. These components require you to add click handlers or other functionality in the form of JavaScript code. See [Programmatic Navigation Actions](https://developer.salesforce.com/docs/platform/mobile-offline/guide/navigation-programmatic-actions.md).

**See Also**

- [_Lightning Web Components Developer Guide:_ Component Reference](https://developer.salesforce.com/docs/component-library/)
