---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d3b9b5c5583453ea04d2e2f742231cb58c156e4230319aeeb2cab643a8fa6c3
title: Configure config.json for DLO-to-DLO Transforms
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/configure-dlo-schema.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/configure-dlo-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 772b789607fb27585d6db2c2471cc8c2641e2618e548242f265eb35e32a2091d
products:
  - Data 360
---
# Configure `config.json` for DLO-to-DLO Transforms

For data lake object (DLO)-to-DLO transforms, configure `config.json` manually if one or more target DLOs don't exist in Data 360, or to add fields to existing target DLOs. Don't use the `sf data-code-extension script scan` command. For each new target DLO, provide its complete schema. For each existing target DLO, declare only the fields to add.

The optional `dataObjects` property in `config.json` defines the schema for a target DLO that doesn't exist or lists fields to add to an existing DLO. When you create a batch data transform by using code extension, Data 360 resolves each write target DLO as shown in this table.

| Target DLO State             | `dataObjects` Needed?                | Result                                                                               |
| :--------------------------- | :----------------------------------- | :----------------------------------------------------------------------------------- |
| Doesn't exist                | Yes. Provide the complete schema.    | Data 360 creates the DLO and adds it to the data space specified in `dataspace`.     |
| Exists, and needs new fields | Yes. Declare only the fields to add. | Data 360 adds fields. It doesn't modify or remove existing fields or DLO properties. |

## `config.json` Schema for a New Target DLO

When the target DLO doesn't exist, define its complete schema in the `dataObjects` property of `config.json`. This example creates `Enriched_Orders__dll` in the `default` data space.

The comments in these examples explain the configuration. Remove them before saving the file as JSON.

```
{
  "entryPoint": "entry_point.py", // Root-level: entry point file
  "dataspace": "default", // Root-level: destination data space
  "permissions": {
    // Root-level: source and target DLO permissions
    "read": {
      "dlo": ["Orders__dll"] // Permissions: input DLOs
    },
    "write": {
      "dlo": ["Enriched_Orders__dll"] // Permissions: output DLOs
    }
  },
  "dataObjects": [
    // Root-level: definitions for new or extended target DLOs
    {
      "name": "Enriched_Orders__dll", // Object: DLO API name (required)
      "label": "Enriched Orders", // Object: human-readable label
      "type": "dataLakeObject", // Object: identifies a DLO
      "category": "Profile", // Object: DLO category
      "fields": [
        // Object: complete field definitions for a new DLO
        {
          "name": "OrderId__c", // Field: API name
          "label": "Order ID", // Field: human-readable label
          "dataType": "text", // Field: data type
          "isPrimaryKey": true // Field: marks the primary key
        },
        {
          "name": "CustomerEmail__c", // Field: API name
          "label": "Customer Email", // Field: human-readable label
          "dataType": "email", // Field: data type
          "isPrimaryKey": false // Field: not a primary key
        },
        {
          "name": "OrderTotal__c", // Field: API name
          "label": "Order Total", // Field: human-readable label
          "dataType": "currency", // Field: data type
          "isPrimaryKey": false // Field: not a primary key
        }
      ]
    }
  ]
}
```

## `config.json` Schema for an Existing Target DLO

To add fields to an exiting target DLO, add a `dataObjects` entry that declares only the fields to add.

**important:** Data 360 doesn't modify or remove existing fields or DLO properties. Existing field labels, data types, primary key settings, and key qualifiers remain unchanged. Existing DLO labels and categories also remain unchanged. Don't repeat existing field definitions or include a primary key field.

```
{
  "entryPoint": "entry_point.py", // Root-level: entry point file
  "dataspace": "default", // Root-level: destination data space
  "permissions": {
    // Root-level: source and target DLO permissions
    "read": {
      "dlo": ["Orders__dll"] // Permissions: input DLOs
    },
    "write": {
      "dlo": ["Enriched_Orders__dll"] // Permissions: output DLOs
    }
  },
  "dataObjects": [
    // Root-level: include only to declare fields to add to an existing target
    {
      "name": "Enriched_Orders__dll", // Object: existing target DLO API name
      "label": "Enriched Orders", // Object: required, but Data 360 ignores it for an existing DLO
      "type": "dataLakeObject", // Object: identifies a DLO
      "category": "Profile", // Object: existing category isn't changed
      "fields": [
        // Object: declare only fields to add; don't repeat existing fields
        {
          "name": "DerivedScore__c", // Field: API name of the new field
          "label": "Derived Score", // Field: human-readable label
          "dataType": "number", // Field: data type
          "isPrimaryKey": false // Field: new field isn't a primary key
        }
      ]
    }
  ]
}
```

## Schema Reference

### Root-Level Properties

Include these root-level properties in `config.json`.

| Property      | Required    | Description                                                                                 |
| :------------ | :---------- | :------------------------------------------------------------------------------------------ |
| `entryPoint`  | Yes         | The main script file that runs when your code extension runs.                               |
| `dataspace`   | Yes         | The data space where Data 360 creates a target DLO.                                         |
| `permissions` | Yes         | Read and write permissions for DLOs.                                                        |
| `dataObjects` | Conditional | Schema definitions for target DLOs that don't exist or that you want to extend with fields. |

### Permissions Schema

The `permissions` object defines which DLOs your script reads from and writes to.

```json
"permissions": {
  "read": {
    "dlo": ["Source_DLO__dll"]
  },
  "write": {
    "dlo": ["Target_DLO__dll"]
  }
}
```

- Include both `read` and `write` permissions.
- Include at least one DLO in each permission list.
- Use different DLOs for read and write operations.

### Object-Level Schema

Each object in the `dataObjects` array represents one write target.

- For each new DLO in the write list, define its schema in `dataObjects`.
- To add fields to an existing DLO in the write list, add a dataObjects entry. Add entries only for DLOs you want to add fields to.

| Property                 | Required    | Type   | Description                                                                                                                            |
| :----------------------- | :---------- | :----- | :------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                   | Yes         | String | DLO API name. It must end with `__dll` and match a name in `permissions.write.dlo`.                                                    |
| `label`                  | Yes         | String | Human-readable DLO label. For a new DLO, Data 360 uses this value. For an existing DLO, Data 360 ignores it.                           |
| `type`                   | Yes         | String | Set to `dataLakeObject`.                                                                                                               |
| `category`               | Yes         | String | Set to `Profile`, `Engagement`, or `Other`. For an existing DLO, Data 360 ignores a different configured category.                     |
| `fields`                 | Yes         | Array  | Field definitions. For a new DLO, include the complete schema and at least one field. For an existing DLO, include only fields to add. |
| `eventDateTimeFieldName` | Conditional | String | Required for a new engagement DLO. It must name a `dateTime` field in `fields` that stores the event timestamp.                        |

Supported categories:

- `Profile`: Profile data, such as accounts or contacts
- `Engagement`: Time-series engagement data, such as events or interactions
- `Other`: Data that doesn't fit the `Profile` or `Engagement` categories

### Field-Level Schema

| Property       | Required    | Type    | Description                                                                                                                                                                                                   |
| :------------- | :---------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`         | Yes         | String  | Field API name. It must end with `__c`.                                                                                                                                                                       |
| `label`        | Yes         | String  | Human-readable field label.                                                                                                                                                                                   |
| `dataType`     | Yes         | String  | Field data type.                                                                                                                                                                                              |
| `isPrimaryKey` | No          | Boolean | Indicates whether the field is a DLO primary key. If omitted, it defaults to `false`. Set it to `true` on at least one field when you create a DLO. It isn't required when you add fields to an existing DLO. |

When you create a DLO, set `isPrimaryKey` to `true` on its primary key field. Data 360 creates the primary key's key qualifier automatically.

Supported `dataType` values:

- `text`: Text or string values
- `email`: Email addresses
- `dateTime`: Date and time values
- `dateOnly`: Date values
- `number`: Numeric values
- `boolean`: True or false values
- `phone`: Phone numbers
- `url`: URLs
- `percent`: Percentage values
- `currency`: Currency values

### Multiple Target DLOs

If your script writes to multiple DLOs, list each write target in `permissions.write.dlo`. Add a dataObjects entry for each target that doesn't exist or needs new fields. .

In this example, `Order_Events__dll` exists and needs no new fields, so it appears only in `permissions.write.dlo`. `Enriched_Orders__dll` exists and needs one new field, so `dataObjects` declares only that field.

```json
{
  "permissions": {
    "write": {
      "dlo": ["Enriched_Orders__dll", "Order_Events__dll"]
    }
  },
  "dataObjects": [
    {
      "name": "Enriched_Orders__dll",
      "label": "Enriched Orders",
      "type": "dataLakeObject",
      "category": "Profile",
      "fields": [
        {
          "name": "DerivedScore__c",
          "label": "Derived Score",
          "dataType": "number",
          "isPrimaryKey": false
        }
      ]
    }
  ]
}
```

## Troubleshoot Configuration and Batch Transform Creation Errors

These issues can occur when you validate the package or create a batch data transform.

| Problem                                                 | Solution                                                                                                    |
| :------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------- |
| A target DLO doesn't exist.                             | Add the target DLO to `permissions.write.dlo` and add a matching complete schema in `dataObjects`.          |
| A target DLO is absent from Data 360 and `dataObjects`. | Add a matching `dataObjects` entry, or create the target DLO before creating the batch data transform.      |
| An Engagement DLO schema is invalid.                    | For a new Engagement DLO, set `eventDateTimeFieldName` to the name of a `dateTime` field in the DLO schema. |

## Next Step

- [Deploy a Custom Script to a Data 360 Sandbox by Using the UI](http://deploy-custom-code.md)

## See Also

- [Write and Validate Custom Scripts](http://author-custom-script.md)
- [Considerations When Writing a Code Extension](http://considerations-when-writing-custom-code.md)
