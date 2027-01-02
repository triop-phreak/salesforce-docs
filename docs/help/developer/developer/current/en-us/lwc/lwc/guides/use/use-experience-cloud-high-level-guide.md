---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39d748882b05922c6ebca5542808bbf528db34e7f1d80d22c6267f7a194ae98f
title: High-Level Guide to Creating Custom Property Types and Editors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-high-level-guide.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-high-level-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 280c5851f0817075519e9bb92f222190c01c4049ba4ce98836c5e520d49980f0
products:
  - Salesforce Platform
---
# High-Level Guide to Creating Custom Property Types and Editors

After you decide which data validations and property editors you want for the properties in your custom component, it's time to start building. This step-by-step summary outlines the process.

Creating a custom property type requires you to create a new metadata type, `LightningTypeBundle`, and a new Lightning web component for each custom property editor. These are the custom elements required for the Custom Article component example.

- **`articleDate`** requires a standard Lightning type
- **`textAlignment`** requires a custom property editor
- **`layoutProperties`** requires a custom property type and a custom property editor

These steps summarize how to build the custom component. To follow along, download the [sample components](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples).

## Reference a Lightning Type

1. Refer to the list of Lightning property types. (See [Lightning Types Reference](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types/lightning-types-reference.html) in the Lightning Types Developer Guide)
2. To use a Lightning type in the Custom Article component, reference it by type attribute in the component's `js-meta.xml` file. (See [Reference a Custom Property Type by Type Attribute](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-reference-by-type-attribute.md).)

## Reference a Custom Property Editor

1. Create a Lightning web component called `alignmentCPE` to act as the property editor for Text Alignment. (See [Create a Custom Property Editor](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-create-custom-editor.md).)
2. To show the custom property editor in the Custom Article component, reference it by editor attribute in the component's `js-meta.xml` file. (See [Reference a Custom Property Editor by Editor Attribute](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-reference-by-editor-attribute.md).)

## Reference a Custom Property Type That Includes a Custom Property Editor

1. Create a custom property editor for Border Style called `borderStyleDropdownCPE`. (See [Create a Custom Property Editor](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-create-custom-editor.md).)
2. Create a custom property type called `layoutProperty` and define its `schema.json` file. (See [Create a LightningTypeBundle](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-create-lightningtypebundle.md).)
3. Specify the custom property editor and define the layout for the properties for the custom property type.
   1. Create an `editor.json` file in the `experienceBuilder` folder. (See [Lightning Type UI Configuration](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-ui-config.html))
   2. In the `editor.json` file, reference the custom property editor in the `componentOverrides` object and specify the layout of the properties in the `layout` object.
4. To show the custom property type in the Custom Article component, reference it by type attribute in the component's `js-meta.xml` file.

**See Also**

- _Code samples_: [custom-property-editor-code-samples](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples)
- [Decide on the Validation for Each Property in the Component](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-decide-validation.md)
- [Decide on the Editor for Each Property in the Component](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-decide-editor.md)
- _Lightning Types Developer Guide_: [Lightning Types Reference](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types/lightning-types-reference.html)
