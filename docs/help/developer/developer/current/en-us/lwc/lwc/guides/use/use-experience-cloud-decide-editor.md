---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46938a20a2b5114f9e3cea20c17840713b6fd34345b1c1bbe7590f60279edee5
title: Decide on the Editor for Each Property in the Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-decide-editor.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-decide-editor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da45092fa3f1c591c7e840ef5c08994ec3dc9b3290fcdff14616a3f55600c3d4
products:
  - Salesforce Platform
---
# Decide on the Editor for Each Property in the Component

Your desired user experience for entering values into each property of a custom component determines whether you can use a standard property editor or whether to create a custom one.

For example, for a text alignment property, consider whether you want the property editor to be a text input field, dropdown menu, or button group. Look at the default property editor that comes with the property type for each property in your custom component and decide if that editor offers the user experience that you want. If it doesn't, create a custom property editor. (For a list of standard Lightning property types, including images of their default property editors, see [Lightning Types Reference](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types/lightning-types-reference.html) in the Lightning Types Developer Guide.)

In the Custom Article component example, these are the desired editors for the properties in the component.

- **`articleDate`**—The default property editor for [`lightning_dateType`](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types/lightning-types-reference.html#lightning__datetype) is a date selector. That's the desired user experience, so you don't need to create a custom editor for this property.
- **`textAlignment`**—The default property editor for this property is a combobox. You want a button group to visually show the alignment options. This user experience requires a custom property editor.
- **`layoutProperties`**—You want to arrange the layout properties on separate tabs in the property panel, but the default editor for [`lightning__objectType`](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types/lightning-types-reference.html#lightning__objecttype) is a vertical layout. For the `borderStyle` property, you want to show different labels for each of the dropdown options and not their actual values. For these user experiences, you must create a custom property type and a custom property editor.

In this example, the desired property editors require you to create a custom property editor for `textAlignment` and `layoutProperties`. In addition, the desired separate tab layout for `layoutProperties` requires you to define this layout in an editor.json file.

**See Also**

- _Lightning Types Developer Guide_: [Lightning Types Reference](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types/lightning-types-reference.html)
- [Decide on the Validation for Each Property in the Component](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-decide-validation.md)
- _Code samples_: [custom-property-editor-code-samples](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples)
