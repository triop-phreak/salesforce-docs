---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6ebb9425efda8bbb9be3593376e52634693bac4a576f35273f06e64ec548ddb
title: Web Template Building Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/web-campaigns-templates/web-template-building-best-practices.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/web-template-building-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c9e37fac7a0592c67c67f3b0896bc8c6a463a16c3367efff6147962f9cbe474
products:
  - Salesforce Personalization
---
# Web Template Building Best Practices

This article outlines best practices for building templates that run optimally on your website.

## Campaign Stats Tracking

If you would like to track campaign stats with Marketing Cloud Personalization, use the data attributes (`data-evg-*`) in the Handlebars HTML. Note that using these data attributes requires the Campaign Stat Tracking gear installed and enabled for your dataset.

Visit the [Campaign Stats Tracking](https://developer.salesforce.com/docs/marketing/personalization/templates/campaign-stats-tracking.md) article to learn more.

## Deferred Rendering

Depending on the SDK namespace you're using, use `SalesforceInteractions.DisplayUtils.pageElementLoaded` or `Evergage.DisplayUtils.pageElementLoaded` to defer rendering of your template until the content zone or target element has loaded on the webpage. Note that this method requires the Display Utilities gear installed and enabled for your dataset.

Visit the [Template Display Utilities](https://developer.salesforce.com/docs/marketing/personalization/guide/web-template-display-utilities.md) article to learn more.

## Zero Flicker Compatibility

In order to prevent "flicker" (where the original website content appears briefly before being replaced by the template), the `apply` function in the Client-side Code must return a Promise that resolves when the template renders. Note that the Flicker Defender gear must also be installed and enabled for your dataset.

Visit the [Flicker Defender](https://developer.salesforce.com/docs/marketing/personalization/guide/flicker-defender.md) article to learn more.

## Accessibility Standards

Develop templates with accessibility in mind. To provide access to individuals who use assistive technologies like screen readers, ensure that your template is compliant with Web Content Accessibility Guidelines (WCAG).

Visit the [Templates Style Guide and Coding Conventions](https://developer.salesforce.com/docs/marketing/personalization/guide/web-templates-style-guide-and-coding-conventions.md) article to learn more. Read the two sections on "Accessibility" under "Handlebars HTML" and "CSS".

## Cross-browser Compatibility

Develop your template to be compatible across different browsers as needed. Click the "Test" button in the template editor to test your template on your website in a new separate browser window.
