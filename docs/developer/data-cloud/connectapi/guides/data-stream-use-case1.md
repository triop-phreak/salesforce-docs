---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f56eab5dbd111eeac84fb9201e397aa4e522ca829d5d43e3c42ca3d37ec3a220
title: "Data Streams: Add Formula Fields to Marketing Cloud Bundles"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/connectapi/guides/data-stream-use-case1.md
canonical_url: https://developer.salesforce.com/docs/data/connectapi/guide/data-stream-use-case1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 218f3a9f3f0b9f7391f51f1ca8ba3e30c980b8423f9d93127b854010e7526049
products:
  - Data 360
---
# Data Streams: Add Formula Fields to Marketing Cloud Bundles

**Business Goal:** Create calculated values in Marketing Cloud bundle data streams without changing the source data. Formula fields calculate values as Data 360 ingests records. For example, create an uppercase version of an email name while preserving the original value.

**Use Case:** A data engineer needs uppercase email names in a Marketing Cloud Email Template bundle data stream. The engineer adds a text formula field that converts `tgt_EmailName` values to uppercase, verifies the mapping, and later changes the formula to use lowercase.

For limit information, see [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm).

![Sequence diagram showing the requests for adding a formula field the Data Stream Connect API.](https://developer.salesforce.com/docs/media/connectapi/data-stream1-seq-diag.png '{"class": "image-md"}')

## Considerations for Adding Formula Fields to Data Streams

- After you add a formula field, you can edit or delete it, but you can't edit formula fields that are already included in the bundle.
- When you add a formula field before deploying the data stream, Data 360 calculates its values during the initial ingestion, including for historical records. If you add a formula field to an existing stream, Data 360 calculates its values during subsequent ingestions, and the new field remains null for records ingested before you add the field.

## Step 1: Add a formula field during stream creation

Use the [create data stream](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Data-Streams/paths/~1ssot~1data-streams/post) endpoint to add a formula field before the data stream's deployment and initial ingestion. In Connect API, a formula field is an entry in the data stream's `mappings` array with a `transformationFormula`. In this example, the formula field converts email names to uppercase.

### Request

Include a formula mapping in the `mappings` array. In the formula expression, reference the source field with `sourceField['<SourceFieldApiName>']`. For formula-only mappings, omit `sourceFieldLabel`.

```
POST https://{dne_cdpInstanceUrl}/services/data/v69.0/ssot/data-streams
```

```json
{
  "connectorInfo": { "...": "..." },
  "refreshConfig": {},
  "sourceFields": [],
  "dataLakeObjectInfo": {},
  "mappings": [
    {
      "targetFieldName": "MyFormulaField",
      "transformationFormula": "UPPER(sourceField['tgt_EmailName'])",
      "targetFieldReturntype": "Text"
    }
  ]
}
```

### Response

The API call returns the new data stream. During ingestion, the `UPPER()` formula converts the source value to uppercase. For example, an email name of Monthly Newsletter produces MONTHLY NEWSLETTER in the formula field.

```json
{
  "dataLakeObjectInfo": {
    "category": "Engagement",
    "name": "MarketingCloudEmailTemplate__dll"
  },
  "label": "Marketing Cloud Email Template",
  "name": "MarketingCloudEmailTemplate",
  "recordId": "0dkRM000000001XYAQ",
  "status": "Processing"
}
```

## Alternative: Add a formula field to an existing data stream

Use the [update data stream](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Data-Streams/paths/~1ssot~1data-streams~1%7BrecordIdOrDeveloperName%7D/patch) endpoint to add a formula field to an existing data stream. Confirm that the data stream is in `Active`, `Error`, or `Inactive` status. The endpoint doesn't support updates while the stream is `Processing`.

### Request

Replace `{recordIdOrDeveloperName}` with the stream's record ID or developer name. Include the formula field in the `mappings` array.

```
PATCH https://{myDomain}/services/data/v69.0/ssot/data-streams/0dkRM000000001XYAQ
```

```json
{
  "mappings": [
    {
      "targetFieldName": "MyFormulaField",
      "transformationFormula": "UPPER(sourceField['tgt_EmailName'])",
      "targetFieldReturntype": "Text"
    }
  ]
}
```

To change the expression later, update the same `targetFieldName` with a new `transformationFormula`. For example, use `LOWER(sourceField['tgt_EmailName'])`.

### Response

The API call returns the updated data stream. The formula calculates values during subsequent ingestions, not when the update request completes.

```json
{
  "dataLakeObjectInfo": {
    "category": "Engagement",
    "name": "MarketingCloudEmailTemplate__dll"
  },
  "label": "Marketing Cloud Email Template",
  "name": "MarketingCloudEmailTemplate",
  "recordId": "0dkRM000000001XYAQ",
  "status": "Processing"
}
```

## Step 2: Verify the formula is added to the data stream

Use the [get data stream](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Data-Streams/paths/~1ssot~1data-streams~1%7BrecordIdOrDeveloperName%7D/get) endpoint to retrieve the data stream and check its formula configuration.

### Request

Set `includeMappings=true`. Replace `{recordIdOrDeveloperName}` with the stream's record ID or developer name.

```
GET https://{myDomain}/services/data/v69.0/ssot/data-streams/0dkRM000000001XYAQ?includeMappings=true
```

### Response

The API call returns the data stream, including its formula mappings. Confirm that the `mappings` array contains the `targetFieldName` and `formula`. Responses can HTML-escape quotes (`&#39;` for `'`). For example, the formula can appear as `UPPER(sourceField[&#39;tgt_EmailName&#39;])`.

```json
{
  "dataLakeObjectInfo": {
    "category": "Engagement",
    "name": "MarketingCloudEmailTemplate__dll"
  },
  "mappings": [
    {
      "formula": "UPPER(sourceField['tgt_EmailName'])",
      "targetFieldName": "MyFormulaField"
    }
  ],
  "recordId": "0dkRM000000001XYAQ",
  "status": "Active"
}
```

Retrieving the mapping verifies the formula configuration. It doesn't verify that ingestion has populated the field.
