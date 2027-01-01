---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2226aa0a09a7765b196a85626d72153ab3ceb2f970476179293f129fa979292b
title: Substitution Variables in Web Experience Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/substitution-variables-web-experience-templates.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 746c0de595009f88ea32c53a0ee17fe90b02ecfc3a2961ba641749216fc9e0f8
products:
  - Salesforce Personalization
---
# Substitution Variables in Web Experience Templates

Substitution variables (`substitutionDefinitions`) are configurable slots within a Salesforce Personalization **Handlebars with JavaScript** experience template. Developers define the available variables and their defaults in the transformer. Variables saved in the template editor are currently required and can't be overridden. At delivery time, the SDK resolves the final values and injects them into the template.

## Variable Definitions

A template declares its variables in `substitutionDefinitions`, a map of named slots. Each variable has a default value and a type. This example defines one `SchemaPath` variable and two `Static` variables.

```js
substitutionDefinitions: {
  Header:   { defaultValue: 'Welcome back',        configType: 'Static' },
  ImageUrl: { defaultValue: '[attributes].[Image]', configType: 'SchemaPath' },
  CtaText:  { defaultValue: 'Shop Now',             configType: 'Static', overrideable: false }
}
```

In the template editor, a variable's output data path corresponds to its name in `substitutionDefinitions`. When `configType` is `SchemaPath`, its content schema field corresponds to `defaultValue`. For a list of fields supported by each slot, see [Substitution Variable Reference for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variable-reference-web-experience-templates.md).

Personalization populates the variables of a template in one of three ways:

- From the default content schema: Personalization creates one variable for each `attributes` field, `contentObject` field, and `relatedContentObjects` entry. Each variable is a `SchemaPath` variable, is required, and isn't overridable.
- From a global template: Personalization copies the global template's `substitutionDefinitions`. For a Handlebars with JavaScript template, it converts bracket-style names, such as `[attributes].[image]`, to dot-style names, such as `attributes.image` and `data.*.X`.
- Manual entry: You add variables using the template editor.

This configuration fragment defines four SchemaPath variables for repeating content in data.

```js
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
```

When you save the variables, Personalization writes each row into the transformer's `payload.substitutionDefinitions`, sorted by name.

This non-runnable sketch lists the fields in a substitution definition.

```js
substitutionDefinitions: {
  "attributes.image": {
    label, description,
    configType: "SchemaPath" | "Static",
    defaultValue: "[attributes].[image]",
    overrideable: false,  // currently forced
    required: true        // currently forced
  }
}
```

## Overrides on an Experience

Personalization sets `overrideable` to `false` and `required` to `true` for every variable when you save a template. As a result, authors can't override variable values.

- Each variable appears as a row in the **Content** tab.
- For each variable, the SDK uses the experience's value if one exists. Otherwise, it uses the `defaultValue` from the template.
- `SchemaPath` rows are dropdowns limited to the valid schema paths for that template type, such as attributes, content fields, and actions.

## Resolve Variables at Delivery

For each key, the SDK uses the experience's `substitutionValues[key]` if present. Otherwise, it uses the definition's `defaultValue`. The SDK then resolves the value by `configType`:

- `Static`: The SDK uses the literal string as is.
- `SchemaPath`: The SDK resolves the path against the decision response data. For example, `data.*.imageUrl__c` reads the `imageUrl__c` value from each data row.

The `defaultValue` of a `SchemaPath` variable is a field from the content schema, which follows the data model object (DMO) fields. A recommendations response contains metadata and data rows. The metadata lists the column names. Each data row holds one value for each column, in the same order. To resolve a `SchemaPath` variable, the SDK finds the column named in the schema path and reads that column's value from each data row.

This trimmed response shows two recommendations:

```json
"recommendations": {
  "dataRows": [
    {
      "row": [
        "https://www.northerntrailoutfitters.com/default/evo-water-bottle---12-fl.-oz.---pink-5122540.html",
        "https://www.northerntrailoutfitters.com/dw/image/v2/BDPX_PRD/on/demandware.static/-/Sites-nto-gear/default/dwb0674b4c/images/hi-res/5122540A4W-0.jpg",
        "",
        0,
        "0heSB0000000yIjYAI",
        "5122540",
        "6.0",
        "EVO Water Bottle - 12 fl. oz. - Pink"
      ]
    },
    {
      "row": [
        "https://www.northerntrailoutfitters.com/default/park-tool-tire-and-tube-repair-kit-5123304.html",
        "https://www.northerntrailoutfitters.com/dw/image/v2/BDPX_PRD/on/demandware.static/-/Sites-nto-gear/default/dwfb60e7ae/images/hi-res/5123304A1Z-0.jpg",
        "",
        1,
        "0heSB0000000yIjYAI",
        "5123304",
        "6.5",
        "Park Tool Tire and Tube Repair Kit"
      ]
    }
  ],
  "metadata": [
    { "name": "ctaUrl__c" },
    { "name": "imageUrl__c" },
    { "name": "itemId" },
    { "name": "rank" },
    { "name": "recommenderId" },
    { "name": "ssot__Id__c" },
    { "name": "ssot__MSRPAmount__c" },
    { "name": "ssot__Name__c" }
  ]
}
```

For the first recommendation, the four variables in the `substitutionDefinitions` fragment under Variable Definitions resolve as follows. The SDK injects the resolved values into the template and renders the result.

| Variable               | Schema path in `defaultValue` | Resolved value                                                                                                                                         |
| ---------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `data.*.ImageURL__c`   | `data.*.imageUrl__c`          | `https://www.northerntrailoutfitters.com/dw/image/v2/BDPX_PRD/on/demandware.static/-/Sites-nto-gear/default/dwb0674b4c/images/hi-res/5122540A4W-0.jpg` |
| `data.*.ssot__Name__c` | `data.*.ssot__Name__c`        | `EVO Water Bottle - 12 fl. oz. - Pink`                                                                                                                 |
| `data.*.UnitPrice__c`  | `data.*.ssot__MSRPAmount__c`  | `6.0`                                                                                                                                                  |
| `data.*.ProductURL__c` | `data.*.ctaUrl__c`            | `https://www.northerntrailoutfitters.com/default/evo-water-bottle---12-fl.-oz.---pink-5122540.html`                                                    |

The second recommendation resolves the same way from its own row. For example, `data.1.ssot__Name__c` is `Park Tool Tire and Tube Repair Kit`.

## Wildcard Variables

A `*` segment in a variable name represents an array dimension. Wildcard names enable repeating content, such as carousels, recommendation grids, and product lists.

This example defines three wildcard variables that share the `Recs` prefix.

```js
substitutionDefinitions: {
  'Recs.*.ImageUrl': { defaultValue: '[ImageUrl__c]',    configType: 'SchemaPath' },
  'Recs.*.Title':    { defaultValue: '[ssot__Name__c]',  configType: 'SchemaPath' },
  'Recs.*.LinkUrl':  { defaultValue: '[PurchaseUrl__c]', configType: 'SchemaPath' }
}
```

At delivery, the `*` expands across the decision's array. For example, an array of three items produces `Recs.0.ImageUrl`, `Recs.1.ImageUrl`, and `Recs.2.ImageUrl`. This template iterates on the shared `Recs` prefix and renders one block for each item in the array.

```handlebars
{{#each Recs}}
  <div>
    <img src="{{ImageUrl}}">
    <a href="{{LinkUrl}}">{{Title}}</a>
  </div>
{{/each}}
```

A wildcard variable behaves differently depending on its `configType`:

- **Wildcard and `Static`:** The same literal broadcasts into every array element, such as a fixed "Add to cart" label.
- **Wildcard and `SchemaPath`:** The schema path must also contain `*` to match. A flat path can't bind to a wildcard name.

For the rules that Personalization enforces on variable names, see [Substitution Variable Reference for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variable-reference-web-experience-templates.md).

## Legacy Handlebars Templates

The Handlebars template type is a legacy type. It injects variable values differently from the Handlebars with JavaScript type.

| Transformer Type               | Injection                   |
| ------------------------------ | --------------------------- |
| **Handlebars** (legacy)        | Through the `subVar` helper |
| **Handlebars with JavaScript** | Directly by variable name   |

This example injects the same two variables, `Header` and `ImageUrl`, in each syntax.

```handlebars
<!-- Handlebars (legacy) -->
<h1>{{subVar 'Header'}}</h1>
<img src="{{subVar 'ImageUrl'}}" alt="">

<!-- Handlebars with JavaScript -->
<h1>{{Header}}</h1>
<img src="{{ImageUrl}}" alt="">
```

## See Also

- [JavaScript Lifecycle Hooks for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/javascript-lifecycle-hooks-web-experience-templates.md)
- [_Salesforce Help_: Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_schema_configure.htm)
