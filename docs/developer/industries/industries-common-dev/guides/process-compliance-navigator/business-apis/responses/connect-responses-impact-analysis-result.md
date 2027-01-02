---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25ef436dc88340631813e00fc5658e4bdabd5e5242eba23c05ac83774270dd8b
title: Impact Analysis Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-impact-analysis-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-impact-analysis-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60f2f786e697f0ed3e14ecdcfa4538d5b110acae647aa1b4aeb80b901895781a
products:
  - Industry Solutions
---

# Impact Analysis Result

Output representation of the impact analysis results for a specific target object type.

## JSON Example



```nolang
{
  "totalResponseCount": 150,
  "impactedRecords": [
    {
      "impactedRecordId": "1Joxx0000004CFUCA2",
      "impactedBy": ["1Ehxx0000004CAKCA2", "1Ehxx0000004CALCA2"]
    }
  ]
}
```

## Properties

| Property Name          | Type                                                                                      | Description                                                        | Filter Group and Version | Available Version |
| ---------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------ | ----------------- |
| `impacted​Records`     | [Impact Analysis Impacted Record](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-impact-analysis-impacted-record.md)[] | List of records that are impacted by the analyzed clause versions. | Big, 67.0                | 67.0              |
| `total​Response​Count` | Integer                                                                                   | Total number of impacted records for this target object type.      | Big, 67.0                | 67.0              |
