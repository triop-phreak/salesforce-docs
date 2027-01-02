---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8f5a4bc37d26a450e7c9d97b2b7a152fbc36106b320264be141fefc9c5ed391
title: Standard Definitions for Layouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-standard-layouts.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-standard-layouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de897a8aef23c81e356585278104cf640055f6a1c4b6dd0643dc03a348e64a7d
products:
  - Salesforce Platform
---
# Standard Definitions for Layouts

Specify the layout of a complex property type by using standard layout definitions. A layout is made up of one or more layout definitions.

These are the standard layout definitions.

- `lightning/verticalLayout`
- `lightning/tabSetLayout`
- `lightning/accordionLayout`

Each layout definition can contain a `lightning/propertyLayout` definition to specify where in the property sheet the property editor is expected to appear. The layout definition takes a required attribute called "property," whose value is a reference to a sub-property in the schema. The property editor that's rendered is based on the `lightning:type` that the sub-property references and whether the sub-property is overridden by the `componentOverrides`.

## lightning/verticalLayout

To arrange your property sheet in a flat list, use the `lightning/verticalLayout` definition. In this case, the properties appear in the order in which you define them in the schema. This layout can take only `lightning/propertyLayout` definitions as children.

Here's a code snippet of a layout with properties for `borderStyle`, `borderWeight`, `borderRadius`, `layoutHeight`, and `layoutWidth` arranged in vertical order.

```json
{
  "editor": {
    "layout": {
      "definition": "lightning/verticalLayout",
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
        },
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
  }
}
```

Here's how the layout looks in the component property panel in Experience Builder.

![Vertical layout in component property panel](https://developer.salesforce.com/media/use-experience-cloud-vertical-layout.png)

## lightning/accordionLayout

To arrange your property sheet in accordion sections, use the `lightning/accordionLayout` definition. This layout definition can take only `lightning/accordionSectionLayout` definitions as children. The `lightning/accordionSectionLayout` definition, in turn, can use only `lightning/propertyLayout` definitions as children.

Here's an example of the properties for `borderStyle`, `borderWeight`, `borderRadius`, `layoutHeight`, and `layoutWidth` laid out in accordion sections for Borders and Size.

```json
{
  "editor": {
    "layout": {
      "definition": "lightning/accordionLayout",
      "children": [
        {
          "definition": "lightning/accordionSectionLayout",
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
          "definition": "lightning/accordionSectionLayout",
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

Here's how the accordion layout looks in the component property panel in Experience Builder.

![Accordion layout for Borders and Size in component property panel](https://developer.salesforce.com/media/use-experience-cloud-accordion-layout.png)

## lightning/tabSetLayout

To arrange your property sheet in tabs, use the `lightning/tabSetLayout` definition. This layout definition can take only `lightning/tabLayout` definitions as children. The `lightning/tabLayout` definition, in turn, can take only `lightning/propertyLayout` definitions as children.

Here's an example of the properties `borderStyle`, `borderWeight`, `borderRadius`, `layoutHeight`, and `layoutWidth` laid out on tabs for Borders and Size.

```json
{
  "editor": {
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

Here's how the tabset layout looks in the component property panel in Experience Builder.

![Tabset layout for Borders and Size in component property panel](https://developer.salesforce.com/media/use-experience-cloud-tabset-layout.png)

**See Also**

- _Code samples_: [custom-property-editor-code-samples](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples)
- _Lightning Types Developer Guide_: [Object-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-object.html)
- _Lightning Types Developer Guide_: [Lightning Type UI Configuration](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-ui-config.html)
