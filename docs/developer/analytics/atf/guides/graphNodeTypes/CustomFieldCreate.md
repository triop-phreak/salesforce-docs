---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e57e9095940dce5a1e416e931c3c0ee9510ad44bda4d92104a787ce9aaa02a0d
title: CustomFieldCreate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/CustomFieldCreate.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/CustomFieldCreate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33f255206e96ba29fbf52996783d66d19f4e22c15c9ec28812be850d5d5d6058
products:
  - CRM Analytics
---
# CustomFieldCreate

Use this node to create a custom field on a Salesforce object.

## Asset Type Name for Rules

`CustomField`

## Example Definition in `chain.json`
```json
{
  "name": "create_contact_custom_field",
  "label": "Create Contact Custom Field",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "Create_Custom_Field_Variables": {
        "graphNodeType": {
          "name": "CustomFieldCreate"
        },
        "parameters": {
          "objectName": "${Variables.objectName}",
          "description": "${Variables.description}",
          "fieldType": "${Variables.fieldType}",
          "fieldName": "${Variables.fieldName}",
          "fieldLabel": "${Variables.fieldLabel}",
          "fieldLength": "${Variables.fieldLength}",
          "condition": "${true}"
        },
        "sources": [],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

## Parameters
| Parameter | Definition |
| --------- | ---------- |
| `objectName` | (Required) The API name of the Salesforce object to add the custom field to, such as `Contact` or `Account`. |
| `fieldName` | (Required) The API name for the custom field. |
| `fieldLabel` | (Required) The label for the custom field. |
| `fieldType` | (Required) The data type of the field, such as `Text`, `Number`, or `Checkbox`. |
| `fieldLength` | (Optional) The length of the field, applicable to text fields only. |
| `description` | (Optional) A description of the custom field. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to create this custom field or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
| App Context Value | Definition |
| --------- | ---------- |
| `App.CustomFields.<template specific asset name>.Id` | The ID of the created custom field. |
| `App.CustomFields.<template specific asset name>.Name` | The API name of the created custom field. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)