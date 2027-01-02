---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5caf2bc1e98e9596bbdf1e3f1431985c601d5659800e7c0f260d4fc8c4557f9d
title: Compliance Procedure Async Evaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-compliance-procedure-async-evaluation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-procedure-async-evaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 740287e43553c38008406dbc520807dfcc7783065cf651846dd014316ecceb76
products:
  - Industry Solutions
---

# Compliance Procedure Async Evaluation

Output representation for the async evaluation results of the compliance procedure.

## JSON Example



```nolang
{
  "jobId": "YYx123456789012345"
}
```

## Properties

| Property Name | Type   | Description                                                                                                               | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `jobId`       | String | Job ID for the asynchronous evaluation process.<br>Use the job ID to get the status of the compliance evaluation process. | Big, 65.0                | 65.0              |
