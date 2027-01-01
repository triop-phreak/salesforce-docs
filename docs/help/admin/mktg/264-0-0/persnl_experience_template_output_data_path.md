---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3a63b2530c4a3cef954f112e9185cc3a6aca9c6363b7268c6d0c0a882ea45a9
title: Output Data Paths and Resolved Data in Experience Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_template_output_data_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_output_data_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc3b001b535a3df668272b83061df812025817fe381ed56e232d9804ef3fa41b
description: Output data paths shape the data object that your template and JavaScript hooks use, so you can change source fields without editing template code.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Output Data Paths and Resolved Data in Experience Templates

Output data paths shape the data object that your template and JavaScript hooks use, so you can change source fields without editing template code.

Use a variable's **Output Data Path** to control the shape of the JSON data object that a Handlebars with JavaScript template uses. JavaScript lifecycle hooks use the same resolved data object through the personalization context.

Output data paths create an abstraction layer between fields in the Personalization Content Schema and the values that template code references. You can change a variable's source schema field without changing the template's HTML or JavaScript.

## How Personalization Resolves Variables

For a variable with a `SchemaPath` configuration type, the default value identifies a field in the selected content schema. Recommendation responses include metadata and data rows.

- The metadata identifies the available columns.
- Each data row contains one value for each column, in the metadata order.
- Personalization finds the column that the schema path identifies, reads the corresponding value from each data row, and places it at the variable's output data path.

When an output data path contains `*`, Personalization creates one object for each recommended item. All wildcard paths for the same collection use the same prefix, such as `data.*`. For the rules that output data paths and wildcards follow, see [How Variable Mapping Works in Handlebars with JavaScript Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm&release=264.0.0&type=5 "Variables map Personalization Content Schema fields to template content, so your template code doesn't depend on source field names.").

## Example Variable Definitions

This example defines variables for a recommendation template.

```json
{
  "substitutionDefinitions": {
    "data.*.ImageURL__c": {
      "label": "image",
      "configType": "SchemaPath",
      "defaultValue": "data.*.imageUrl__c",
      "required": true
    },
    "data.*.ssot__Name__c": {
      "label": "name",
      "configType": "SchemaPath",
      "defaultValue": "data.*.ssot__Name__c",
      "required": true
    },
    "data.*.UnitPrice__c": {
      "label": "price",
      "configType": "SchemaPath",
      "defaultValue": "data.*.ssot__MSRPAmount__c",
      "required": true
    },
    "data.*.ProductURL__c": {
      "label": "url",
      "configType": "SchemaPath",
      "defaultValue": "data.*.ctaUrl__c",
      "required": true
    }
  }
}
```

In these definitions, the variable name is the output data path, and `defaultValue` is the Source Schema Path. The label identifies the variable in the configuration interface.

  
| Label | Output Data Path | Source Schema Path |
| --- | --- | --- |
| Image | `data.*.ImageURL__c` | `data.*.imageUrl__c` |
| Name | `data.*.ssot__Name__c` | `data.*.ssot__Name__c` |
| Price | `data.*.UnitPrice__c` | `data.*.ssot__MSRPAmount__c` |
| URL | `data.*.ProductURL__c` | `data.*.ctaUrl__c` |

## Example Recommendation Response

This trimmed recommendation response has two data rows. The metadata shows the column that each position in a row represents.

```json
{
  "recommendations": {
    "dataRows": [
      {
        "row": [
          "https://www.example.com/products/evo-water-bottle",
          "https://www.example.com/images/evo-water-bottle.jpg",
          "6.0",
          "EVO Water Bottle - 12 fl. oz. - Pink"
        ]
      },
      {
        "row": [
          "https://www.example.com/products/tire-repair-kit",
          "https://www.example.com/images/tire-repair-kit.jpg",
          "6.5",
          "Park Tool Tire and Tube Repair Kit"
        ]
      }
    ],
    "metadata": [
      { "name": "ctaUrl__c" },
      { "name": "imageUrl__c" },
      { "name": "ssot__MSRPAmount__c" },
      { "name": "ssot__Name__c" }
    ]
  }
}
```

For the first recommendation, Personalization maps the first row to these output values.

  
| Output Data Path | Source Schema Path | Resolved Value |
| --- | --- | --- |
| `data.0.ImageURL__c` | `data.*.imageUrl__c` | `https://www.example.com/images/evo-water-bottle.jpg` |
| `data.0.ssot__Name__c` | `data.*.ssot__Name__c` | `EVO Water Bottle - 12 fl. oz. - Pink` |
| `data.0.UnitPrice__c` | `data.*.ssot__MSRPAmount__c` | `6.0` |
| `data.0.ProductURL__c` | `data.*.ctaUrl__c` | `https://www.example.com/products/evo-water-bottle` |

The second data row resolves in the same way and becomes `data.1`.

## Resulting Template Data

After Personalization applies the output data paths, Handlebars and JavaScript lifecycle hooks receive this resolved data object.

```json
{
  "data": [
    {
      "ImageURL__c": "https://www.example.com/images/evo-water-bottle.jpg",
      "ssot__Name__c": "EVO Water Bottle - 12 fl. oz. - Pink",
      "UnitPrice__c": "6.0",
      "ProductURL__c": "https://www.example.com/products/evo-water-bottle"
    },
    {
      "ImageURL__c": "https://www.example.com/images/tire-repair-kit.jpg",
      "ssot__Name__c": "Park Tool Tire and Tube Repair Kit",
      "UnitPrice__c": "6.5",
      "ProductURL__c": "https://www.example.com/products/tire-repair-kit"
    }
  ]
}
```

The `data` array is created from the shared `data.*` prefix. Each output data path supplies one property for every item in the array.

## Resolved Data in a Template

For repeating content, iterate over the collection. Inside the `each` block, reference the property for the current item.

```handlebars
<div class="product-list">
  {{#each data}}
    <div class="product-card">
      <a href="{{ProductURL__c}}">
        <img src="{{ImageURL__c}}" alt="{{ssot__Name__c}}">
        <h3>{{ssot__Name__c}}</h3>
      </a>
      <span class="price">${{UnitPrice__c}}</span>
    </div>
  {{/each}}
</div>
```

In this example, `{{#each data}}` runs once for each recommendation. The output data path determines the property names that the template references. The source schema path only determines where Personalization gets each value.

#### See Also

- [How Variable Mapping Works in Handlebars with JavaScript Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm&release=264.0.0&type=5 "Variables map Personalization Content Schema fields to template content, so your template code doesn't depend on source field names.")
- [How JavaScript and Lifecycle Hooks Work in Web Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_javascript.htm&release=264.0.0&type=5 "Add custom behavior to personalized web content with optional lifecycle hooks that prepare content, add interactions, and clean up custom changes.")
- [Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template.htm&release=264.0.0&type=5 "An experience template defines how personalized content is presented. For web experiences, a template can use HTML, CSS, and template variables to present content returned by a personalization decision. A Handlebars with JavaScript template can also add behavior, such as interactive controls for a product carousel.")
- [Using Content Schemas](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_using.htm&release=264.0.0&type=5 "Personalization content schemas (previously called response templates) are required when configuring personalization points, personalization campaigns, and personalization decisions. A content schema defines the configuration options available to marketers when they’re building a personalization decision. The content schema also ensures that all decision responses for a given personalization point or campaign return data in the same format.")
- [Substitution Variables in Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.html)
- [Substitution Variable Reference for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variable-reference-web-experience-templates.html)