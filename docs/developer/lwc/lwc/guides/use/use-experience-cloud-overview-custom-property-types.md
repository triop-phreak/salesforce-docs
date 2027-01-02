---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35765a49d69339557f2c81af499d62684f7eb5b81c404ae22fbc1c77f4f6c5a5
title: "Overview: Creating Custom Property Types and Editors"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-overview-custom-property-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-overview-custom-property-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc69676583cce2b30f12980677dc0c808594568fe9e86e62b95ec547440bd7de
products:
  - Salesforce Platform
---
# Overview: Creating Custom Property Types and Editors

This walkthrough is for anyone who's creating a custom property type or editor for the first time or who needs a refresher.

Let's say that you have a Lightning web component for Experience Builder called Standard Article, and you want to create one with more intuitive property editors, called Custom Article. Both components require properties for title, date updated, content, text alignment, background color, and layout borders and size. The Standard Article component, which doesn't use custom property types or editors, looks like this.

![Property panel for the Standard Article component](https://developer.salesforce.com/media/use-experience-cloud-standard-article.png)

Before you begin to build a custom component, consider your requirements for data validation and user experience for the component's properties. These requirements determine which property types and editors you need to create and whether a standard solution is sufficient, rather than a custom one.

In this example, the Custom Article component demonstrates how you can improve the user experience with custom property types and editors. Download the [sample components](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples) to see how the `articleDate`, `textAlignment`, and `layoutProperties` are configured in the Standard Article and Custom Article components.

![Property panel for the Custom Article component](https://developer.salesforce.com/media/use-experience-cloud-custom-article.png)

**See Also**

- _Code samples_: [custom-property-editor-code-samples](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples)
