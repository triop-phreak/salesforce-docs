---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e3819f6c9a6dc0b601df729759c26c21bca93aead6f503b5f00a3f0075b3cf7
title: How Variable Mapping Works in Handlebars with JavaScript Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_template_variable_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfc83bda5f4e4b26e0dc32533be677fb11494ee7c87e52afdf1b60d8e351b03f
description: Variables map Personalization Content Schema fields to template content, so your template code doesn't depend on source field names.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# How Variable Mapping Works in Handlebars with JavaScript Templates

Variables map Personalization Content Schema fields to template content, so your template code doesn't depend on source field names.

In a Handlebars with JavaScript experience template, variables map fields in a Personalization Content Schema to content in the template. Output data paths keep template references independent of source field names and support repeating content.

For example, a product-image variable can get its value from an image URL field in a Personalization Content Schema. The template code references the variable instead of the source field.

Variables come from a global template, or they're populated from the selected Personalization Content Schema. You can also add variables individually. For configuration steps, see [Create an Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_create.htm&release=264.0.0&type=5 "Create an experience template from scratch or start with a global template. For a web experience, define the content and variables it uses. If the selected template type supports JavaScript, you can also add behavior for the rendered content."). See [Substitution Variables in Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.html).

## Variable Fields and Values

Each variable represents a content attribute, such as a product name, an image URL, or a link. A response-field mapping has three parts.

- **Label** identifies the variable in the configuration interface.
- **Output Data Path** defines the variable's name and location in the template output payload.
- **Content Schema Field** identifies the response field that supplies the variable's value.

The output path specifies where the value belongs in the template data. The source field specifies where the value comes from. You can select a different source field without changing the variable reference in the template code.

A variable gets its value from a response field or uses a static value. Response-field values come from the personalization decision returned for the visitor. A static value is fixed content, such as a button label.

Configure a default source mapping or static value for every variable in the template. After you assign default values to each variable, the **Next** button is available so that you can continue to the next step.

## Variable References in Template Code

In a Handlebars with JavaScript template, use the variable's output data path to reference its value in the HTML. The label identifies the variable in the configuration interface, but it isn't the reference that the code uses.

To see how Personalization turns schema fields into the data object that your template code references, see [Output Data Paths and Resolved Data in Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_output_data_path.htm&release=264.0.0&type=5 "Output data paths shape the data object that your template and JavaScript hooks use, so you can change source fields without editing template code.").

## Repeating Content

A wildcard (`*`) in an output data path represents a collection of items. Use wildcard mappings for product carousels, recommendation grids, or other content that repeats for each item that a decision returns.

For example, a global recommendation template defines variables for each product's image, title, price, and link. The following table uses a collection named `data`, with `imageUrl`, `name`, `price`, and `url` values for each item.

  
| Output Data Path | Content Schema Field | Content Supplied |
| --- | --- | --- |
| `data.*.imageUrl` | `ImageUrl__c` | Image URL for each recommendation |
| `data.*.name` | `ssot__Name__c` | Title for each recommendation |
| `data.*.url` | `ProductURL__c` | Link URL for each recommendation |
| `data.*.price` | `ssot__MSRPAmount__c` | Price for each recommendation |

The output paths in this table show the structure of the template's data. They aren't source paths in a Personalization Content Schema, and the source field names aren't executable paths or exact UI labels. Map each variable to the corresponding response field in your selected template. When a wildcard variable uses a response-field mapping, the selected source schema path also includes a wildcard for the repeating collection.

When the variables are mapped to the fields for each recommended product, a decision that contains three recommendations supplies three items in `data`. Each item contains the mapped `imageUrl`, `name`, `price`, and `url` values.

A wildcard variable with a static value uses the same value for every item. For example, each recommendation shows the same Add to cart label. The static value doesn't determine the number of recommendations.

## Repeating Content in Template Code

For repeating content, a reference inside a Handlebars `each` block uses the field name within the current item. For example, the output path `data.*.name` supplies a `name` value for each item in `data`. Inside `{{#each data}}`, use `{{name}}` to show that item's title.

This Handlebars fragment shows the image, title, and price of each item in `data`.

```
{{#each data}}
  <img src="{{imageUrl}}" alt="{{name}}" />
  <p>{{name}}</p>
  <p>{{price}}</p>
{{/each}}
```

For three recommendations, the fragment produces one paragraph for each product title.

## Output Data Path Rules

Personalization checks output data paths when you save the template. The rules apply to **Output Data Path**, not to **Label**.

- Start each path with a letter.
- Use a unique path for each variable in the template.
- Use at most one wildcard in each path.
- Place the wildcard between named segments, not at the beginning or end. `Recs.*.ImageUrl` follows this rule. `*.ImageUrl` and `Recs.*` don't.
- Use the same collection prefix for all wildcard paths in the template. `Recs.*.ImageUrl` and `Recs.*.Title` share a prefix. `Recs.*.ImageUrl` and `Data.*.Title` don't.
- Avoid conflicting wildcard and non-wildcard paths. For example, don't define both `Recs.*.ImageUrl` and `Recs.ImageUrl`.

## Verify the Mapped Values

Preview the experience with representative decision data to check the mapped values. For repeating content, check the values for each item. If content is missing or incorrect, check the selected content schema field and the variable reference in the code. See [Preview the Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm&type=5&language=en_US).

#### See Also

- [Output Data Paths and Resolved Data in Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_output_data_path.htm&release=264.0.0&type=5 "Output data paths shape the data object that your template and JavaScript hooks use, so you can change source fields without editing template code.")
- [How JavaScript and Lifecycle Hooks Work in Web Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_javascript.htm&release=264.0.0&type=5 "Add custom behavior to personalized web content with optional lifecycle hooks that prepare content, add interactions, and clean up custom changes.")
- [Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template.htm&release=264.0.0&type=5 "An experience template defines how personalized content is presented. For web experiences, a template can use HTML, CSS, and template variables to present content returned by a personalization decision. A Handlebars with JavaScript template can also add behavior, such as interactive controls for a product carousel.")
- [Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&release=264.0.0&type=5 "To make sure that the requesting app consistently renders your personalization output the same way, you use a personalization content schema (formerly called a response template) to define the shape of the personalization data.")
- [Substitution Variables in Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.html)
- [Substitution Variable Reference for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variable-reference-web-experience-templates.html)