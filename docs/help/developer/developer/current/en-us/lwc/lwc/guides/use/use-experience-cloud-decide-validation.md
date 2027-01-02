---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c77f3aa47dae0e9531648cf91593a0502cd929a55a565a1881f13492c48da79d
title: Decide on the Validation for Each Property in the Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-decide-validation.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-decide-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fecb4b50be2b70d05539999571ce40fd7837652ed11e14625d268f40e6a47ae
products:
  - Salesforce Platform
---
# Decide on the Validation for Each Property in the Component

The type of data validation that you require for each property in a custom component determines whether you can use an existing standard property type or whether to create a custom one.

Usually when you create a custom Lightning web component, you include validations to verify that the data values that users enter into each component property are acceptable. In the Custom Article component example, these are the desired validations for the component's properties.

- **`articleDate`**—You want to ensure that users enter a date. The standard `lightning_dateType` provides the validation that you need, so you can use that standard Lightning type for this property.

- **`textAlignment`**—You don't need any data validations for this property, so you don't need a custom property type. You can just specify `<property type="String">` in the `js-meta.xml` file for the Custom Article component.

- **`layoutProperties`**—You want to ensure that users always indicate a style, weight, and radius for the borders around the article. You can use the standard property type called `lightning__objectType` to create a custom property type with multiple properties.

In this example, the desired validations require you to create one custom property type for `layoutProperties`. You can use standard property types for the other two custom properties.

**See Also**

- _Lightning Types Developer Guide_: [Lightning Types Reference](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types/lightning-types-reference.html)
- [Decide on the Editor for Each Property in the Component](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-decide-editor.md)
- _Code samples_: [custom-property-editor-code-samples](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples)
