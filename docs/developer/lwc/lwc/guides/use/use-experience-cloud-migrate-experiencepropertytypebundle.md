---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0084f2ed7157d956692bd8fdd37207aa20339d710ee0b5078acb7831e108f09a
title: Migrate from ExperiencePropertyTypeBundle to LightningTypeBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-migrate-experiencepropertytypebundle.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-migrate-experiencepropertytypebundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c903cbdbda76f2ee9adeb55d2431c98ba77365797b6458f336e35fdcf52e7de4
products:
  - Salesforce Platform
---
# Migrate from `ExperiencePropertyTypeBundle` to `LightningTypeBundle`

If you created any custom property types using `ExperiencePropertyTypeBundle`, update the relevant custom Lightning web components to reference the new `LightningTypeBundle` instead.

1. Create a new `LightningTypeBundle` and give it a different name from the original `ExperiencePropertyTypeBundle`. (See [Object-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-object.html) in the Lightning Types Developer Guide.)
2. Copy the `schema.json` file from the `ExperiencePropertyTypeBundle` to the new `LightningTypeBundle`.
3. For an `ExperiencePropertyTypeBundle` that has a `design.json` file, create a new `editor.json` file in the `LightningTypeBundle` and place it in the `experienceBuilder` folder. To create the `editor.json` file, copy the contents of the `design.json` file to `editor.json` and replace:
   - `propertySheet` with `editor`
   - `propertyRenderers` with `componentOverrides`
   - `view` with `layout`
4. Update the `type` attribute in the custom Lightning web component's `js-meta.xml` file to point to the new `LightningTypeBundle`.
5. Deploy the new `LightningTypeBundle` and updated custom Lightning web component to your org.
6. If the `ExperiencePropertyTypeBundle` is not part of a managed package, delete it using `destructiveChanges.xml` (See [Deleting Components from an Organization](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy_deleting_files.htm) in the Metadata API Developer Guide.)

Here's an example of an `ExperiencePropertyTypeBundle`'s `design.json` file.

```json
{
  "propertySheet": {
    "propertyRenderers": {
      "borderStyle": {
        "definition": "c/borderStyleDropdownCPE"
      }
    },
    "view": {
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

Here's the equivalent `LightningTypeBundle` `editor.json` file.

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

- _Metadata API Guide_: [ExperiencePropertyTypeBundle (Beta)](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_experiencepropertytypebundle.htm)
- _Metadata API Guide_: [LightningTypeBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_lightningtypebundle.htm)
