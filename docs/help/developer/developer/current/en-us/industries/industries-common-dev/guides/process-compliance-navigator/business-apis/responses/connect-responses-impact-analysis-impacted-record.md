---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 676662899c16d3e186206ca4e10b7d1b8693dabb20178b1cdf813c1e33f2eb92
title: Impact Analysis Impacted Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-impact-analysis-impacted-record.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-impact-analysis-impacted-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eef65cfebfea770d6f208ab282c0fe58c5803c394688f5eda8ae3cd50713848e
products:
  - Industry Solutions
---

# Impact Analysis Impacted Record

Output representation of the details of an impacted record in impact analysis results.

## JSON Example



```nolang
{
  "impactedRecordId": "1Joxx0000004CFUCA2",
  "impactedBy": ["1Ehxx0000004CAKCA2", "1Ehxx0000004CALCA2"]
}
```

## Properties

| Property Name       | Type     | Description                                         | Filter Group and Version | Available Version |
| ------------------- | -------- | --------------------------------------------------- | ------------------------ | ----------------- |
| `impactedBy`        | String[] | IDs of the clause versions that impact this record. | Big, 67.0                | 67.0              |
| `impacted​RecordId` | String   | ID of the impacted record.                          | Big, 67.0                | 67.0              |
