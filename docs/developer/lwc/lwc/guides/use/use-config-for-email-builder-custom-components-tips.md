---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7764819833ce826c44c3b8025d5254b752c567ca1400150e35c1e839c902e29
title: Considerations for Custom Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-for-email-builder-custom-components-tips.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-email-builder-custom-components-tips.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 451d02585f0daa29c1d40c4f8edd879c1fa257792176a76a2ca80e557280af16
products:
  - Salesforce Platform
---
# Considerations for Custom Components

Certain custom components that work in Lightning App Builder aren’t compatible for use in the Email Content Builder. Review the requirements for existing custom components before enabling them for use in the email builder.

## Unsupported Items

The rendering engine that powers our content builder is run in a secure environment. However, there are limits on what code you can add in the custom component files.

- Any type of DOM API
- The `renderedCallback()` lifecycle hook in `.js` file
- The Web API `fetch()` method in `.js` files
- `<script>` tags in `.html` files
- References to the `window` object in `.js` files
- Base components in the `lightning` namespace
- The wire service using the `@wire` syntax
- Apex classes, except for those that extend [`PicklistEntry`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_PicklistEntry.htm) or [`DynamicPicklist`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_VisualEditor_DynamicPickList.htm)

## CSS File

- SLDS tokens and `:host` selectors aren’t supported.
- We recommend you use a unique class name or prepend CSS class names with a namespace to differentiate from other components.

## Picklists

- Populate a picklist by creating the HTML markup using Apex.
- External callouts from Apex that are used as a picklist data source only work if the following method is overridden: `global override Boolean isValid(Object attributeValue){return true;}`
