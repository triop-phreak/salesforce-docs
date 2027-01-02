---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb39480568d124de6c07fc2a0cb09cb39a9bd971eedab75e457dbb3c5ad5586d
title: CSVUpsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/CSVUpsert.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/CSVUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d50ddf39718d2d156ad4b5ad168996ebc2c3e42f2ea42b5e38f45fb0c19196e
products:
  - CRM Analytics
---
# CSVUpsert

Use this node to upload a CSV file to Amazon S3 using temporary credentials and populate the app context with bucket/path information. Downstream `DataStream` tasks can then consume the uploaded file to produce a data lake object (DLO).

## Asset Type Name for Rules

`CSVs`

## Example Definition in `chain.json`
```json
{
  "name": "upload_csv",
  "label": "Uploads CSV data",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "update_csv": {
        "graphNodeType": {
          "name": "CSVUpsert"
        },
        "parameters": {
          "name": "CustomersCSV",
          "file": "csvs/customers-100.csv"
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
| `name` | (Required) The developer name for this CSV upload. |
| `file` | (Required) The path, relative to the template bundle root, to the CSV file to upload. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to upload this CSV or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
| App Context Value | Definition |
| --------- | ---------- |
| `App.CSVs.<template specific asset name>.Bucket` | The S3 bucket where the CSV was uploaded. |
| `App.CSVs.<template specific asset name>.Path` | The path within the S3 bucket for the uploaded CSV. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)