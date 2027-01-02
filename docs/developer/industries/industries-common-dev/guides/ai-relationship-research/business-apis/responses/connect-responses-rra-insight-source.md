---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 589542f15f2f80578a6632b231a7baedc2aec0006a9e8262592f53d90c6f0b93
title: RRA Insight Source
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-insight-source.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41b40bf359817f273a6d4732ed3523c1a9dd4fc95895a76cdebf1b6d1a0d1325
products:
  - Industry Solutions
---

# RRA Insight Source

Output representation of source details that's used to derive a relationship. Source provenance maps to RRAInsightSource.

## JSON Example



```nolang
[
      {
        "sourceId": "rra-src-10",
        "sourceType": "DATA_CLOUD_NOTE",
        "sourceReference": "DCRRANote:0hNxx0000000CCC",
        "sourceMetadata": {
          "noteSource": "SalesEmail",
          "retrievedAt": "2026-01-15T21:01:00.000Z"
        },
        "confidenceScore": 0.90,
        "dataSensitivity": "INTERNAL"
      }
    ]
```

## Properties

| Property Name     | Type                 | Description                                                      | Filter Group and Version | Available Version |
| ----------------- | -------------------- | ---------------------------------------------------------------- | ------------------------ | ----------------- |
| `confidenceScore` | Double               | Score that represents the reliability of the source.             | Big, 67.0                | 67.0              |
| `dataSensitivity` | String               | Sensitivity classification of the source data, such as INTERNAL. | Big, 67.0                | 67.0              |
| `noteSource`      | String               | Origin of the note, such as SalesEmail.                          | Big, 67.0                | 67.0              |
| `retrievedAt`     | String               | Date and time when the system retrieves the source data.         | Big, 67.0                | 67.0              |
| `sourceId`        | String               | Unique identifier of the source.                                 | Big, 67.0                | 67.0              |
| `sourceMetadata`  | Map\<String, Object> | Additional metadata about the source.                            | Big, 67.0                | 67.0              |
| `sourceReference` | String               | Reference identifier that links to the original source record.   | Big, 67.0                | 67.0              |
| `sourceType`      | String               | Type of the source, such as DATA_CLOUD_NOTE.                     | Big, 67.0                | 67.0              |
