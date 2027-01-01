---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a428dfe0adfd5c317a4fa4bfce41819dc54d0b53c4e6fe5d6d3abb630fcf0f3
title: Substitution Variable Reference for Web Experience Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/substitution-variable-reference-web-experience-templates.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variable-reference-web-experience-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95d6cf5f697fabdd900ba974461e6f622e34a43cddfcab12434c42452cbfb03e
products:
  - Salesforce Personalization
---
# Substitution Variable Reference for Web Experience Templates

A substitution variable supports a set of fields in a **Handlebars with JavaScript** experience template, and follows naming rules when its name contains a wildcard. To learn how substitution variables work, see [Substitution Variables in Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.md).

## substitutionDefinitions Fields

A template declares each variable in `substitutionDefinitions` with these fields.

| Field                     | Required            | Description                                                                                                                                                  |
| ------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `defaultValue`            | Yes                 | Used when no override is given. A variable without `defaultValue` excludes the whole template from the template picker in Web Personalization Manager (WPM). |
| `configType`              | No                  | `SchemaPath` is a path into decision data that the SDK resolves at delivery. `Static` (default) is a literal string.                                         |
| `overrideable`            | No (default `true`) | If `false`, the variable is hidden from authors in the Content tab, and `defaultValue` always applies.                                                       |
| `label` and `description` | No                  | The display name and helper text in the Content tab.                                                                                                         |
| `required`                | No (default `true`) | If `false`, the variable is optional at render time.                                                                                                         |

**note:** Variables that the template saves are currently non-overridable and required, regardless of the values in the row.

## Wildcard Naming Rules

Personalization enforces these rules on wildcard variable names when you save a template.

| Rule                                                                | Invalid Example                                |
| ------------------------------------------------------------------- | ---------------------------------------------- |
| The name starts with a letter.                                      | `*.ImageUrl`                                   |
| The name has at most one `*`.                                       | `Recs.*.Stuff.*.ImageUrl`                      |
| The `*` isn't the first or last segment.                            | `Recs.*`                                       |
| All wildcard names in a template share the same array prefix.       | `Recs.*.ImageUrl` and `Data.*.Title` together  |
| A wildcard name doesn't conflict with a flat name at the same path. | `Recs.*.ImageUrl` and `Recs.ImageUrl` together |
| Names are unique within a template.                                 | Duplicate keys                                 |

## See Also

- [Substitution Variables in Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.md)
- [JavaScript Lifecycle Hooks for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/javascript-lifecycle-hooks-web-experience-templates.md)
