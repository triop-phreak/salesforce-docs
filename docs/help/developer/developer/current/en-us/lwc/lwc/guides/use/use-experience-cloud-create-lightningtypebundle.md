---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 156480473b4aadc1d751d4b51427068a2f404e450877fa985bd60a51b0a3fc0f
title: Create a LightningTypeBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-create-lightningtypebundle.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-create-lightningtypebundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 107961fe8fbd052a652fde4e62aa5a1301371277e6ec441751ed3c69267af474
products:
  - Salesforce Platform
---
# Create a LightningTypeBundle

To create a custom property type, first create a `LightningTypeBundle`. Experience Builder supports only object-based custom `LightningTypeBundle`. It doesn't support Apex-based custom `LightningTypeBundle`.

Only these Lightning types are supported for a custom `LightningTypeBundle`'s nested properties.

- `lightning__booleanType`
- `lightning__dateType`
- `lightning__dateTimeType`
- `lightning__integerType`
- `lightning__multilineTextType`
- `lightning__numberType`
- `lightning__richTextType`
- `lightning__textType`
- `lightning__urlType`

For example, as this code sample illustrates, you can't use `lightning__dateTimeStringType` or a custom property type such as `c__layoutProperty`.

```json
{
  "title": "Container Properties",
  "lightning:type": "lightning__objectType",
  "properties": {
    "borderStyle": {
      "lightning:type": "lightning__textType",
      "title": "Border Style"
    },
    "layoutStyle": {
      "lightning:type": "c__layoutProperty",
      "title": "Layout Style"
    },
    "expiryDate": {
      "lightning:type": "lightning__dateTimeStringType",
      "title": "Expiry Date"
    }
  },
  "required": []
}
```

In the Custom Article component example, here's how the `schema.json` file for the `layoutProperty LightningTypeBundle` is defined. Download the [sample components](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples) to follow along.

```json
{
  "title": "Layout Properties",
  "lightning:type": "lightning__objectType",
  "properties": {
    "borderStyle": {
      "lightning:type": "lightning__textType",
      "title": "Border Style"
    },
    "borderWeight": {
      "lightning:type": "lightning__integerType",
      "title": "Border Weight (px)"
    },
    "borderRadius": {
      "lightning:type": "lightning__integerType",
      "title": "Border Radius (px)"
    },
    "layoutHeight": {
      "lightning:type": "lightning__integerType",
      "title": "Layout Height (px)"
    },
    "layoutWidth": {
      "lightning:type": "lightning__integerType",
      "title": "Layout Width (px)"
    }
  },
  "required": []
}
```

In this example, for the `layoutProperty LightningTypeBundle` to override the editor component for the `borderStyle` property and lay out the properties in a tabset format, create this editor.json file in the experienceBuilder folder.

```json
{
  "editor": {
    "componentOverrides": {
      "borderStyle": {
        "definition": "c/borderStyleDropdownCPE"
      }
    },
    "layout": {
      "definition": "lightning/tabSetLayout",
      "children": [
        {
          "definition": "lightning/tabLayout",
          "attributes": {
            "label": "Borders"
          },
          "children": [
            {
              "definition": "lightning/propertyLayout",
              "attributes": {
                "property": "borderStyle"
              }
            },
            {
              "definition": "lightning/propertyLayout",
              "attributes": {
                "property": "borderWeight"
              }
            },
            {
              "definition": "lightning/propertyLayout",
              "attributes": {
                "property": "borderRadius"
              }
            }
          ]
        },
        {
          "definition": "lightning/tabLayout",
          "attributes": {
            "label": "Size"
          },
          "children": [
            {
              "definition": "lightning/propertyLayout",
              "attributes": {
                "property": "layoutHeight"
              }
            },
            {
              "definition": "lightning/propertyLayout",
              "attributes": {
                "property": "layoutWidth"
              }
            }
          ]
        }
      ]
    }
  }
}
```

**See Also**

- _Code samples_: [custom-property-editor-code-samples](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples)
- _Lightning Types Developer Guide_: [Object-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-object.html)
- _Lightning Types Developer Guide_: [Lightning Type UI Configuration](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-ui-config.html)
