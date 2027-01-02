---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4010bbcefbd616021de75c9036c47eae4335ba4180cd08b9247f5a01a08683d
title: RRA Rel Evidence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-rel-evidence.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-rel-evidence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55fe1bbd490a7e58b958432b429fae4a693d494e4b8312035488259c14e3dd80
products:
  - Industry Solutions
---

# RRA Rel Evidence

Output representation of evidence that supports a relationship. Evidence maps to RRARelEvidence.

## JSON Example



```nolang

    "evidence": [
      {
        "evidenceId": "rra-evid-9001",
        "relationshipId": "rra-rel-100",
        "sourceId": "rra-src-10",
        "contentHash": "b94d27b9934d3e08a52e52d7da7dabfa",
        "evidenceSnippet": "Jane mentioned she has been partnering with John on procurement for the past two quarters.",
        "startOffset": 0,
        "endOffset": 91,
        "evidenceQuality": 0.80,
        "additionalDetails": null
      }
    ]

```

## Properties

| Property Name       | Type                 | Description                                                   | Filter Group and Version | Available Version |
| ------------------- | -------------------- | ------------------------------------------------------------- | ------------------------ | ----------------- |
| `additionalDetails` | Map\<String, Object> | Additional information related to the evidence.               | Big, 67.0                | 67.0              |
| `contentHash`       | String               | Hash value that represents the evidence content.              | Big, 67.0                | 67.0              |
| `endOffset`         | Integer              | End position of the snippet in the original source content.   | Big, 67.0                | 67.0              |
| `evidenceId`        | String               | Unique identifier of the evidence record.                     | Big, 67.0                | 67.0              |
| `evidenceQuality`   | Double               | Score that represents the quality of the evidence.            | Big, 67.0                | 67.0              |
| `evidenceSnippet`   | String               | Extracted text snippet that supports the relationship.        | Big, 67.0                | 67.0              |
| `relationshipId`    | String               | Identifier of the relationship that the evidence supports.    | Big, 67.0                | 67.0              |
| `sourceId`          | String               | Identifier of the source from which the evidence originates.  | Big, 67.0                | 67.0              |
| `startOffset`       | Integer              | Start position of the snippet in the original source content. | Big, 67.0                | 67.0              |
