---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f92326a0a3b3e92e9ec3b6b99d3a4a584376030c0a6af623ba61ad63ce3c181f
title: Compliance Control Evaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/responses/connect-responses-compliance-control-evaluation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-compliance-control-evaluation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c238a6568ceba80dc55e932deb011f657f223bcb75b0f8050716f12db9835708
products:
  - Industry Solutions
---

# Compliance Control Evaluation

Output representation details of a compliance control evaluation.

## JSON Example



```nolang
[
      {
        "complianceControlId": "18QXX0001234501",
        "complianceControlVersionId": "18tXX0001234501",
        "status": "SUCCESS",
        "isCompliant": true,
        "complianceMessage": "Control A passed",
        "errorId": [],
        "errorMessage": []
      }
    ]
```

## Properties

| Property Name                 | Type    | Description                                                                                                                                                                                                                            | Filter Group and Version | Available Version |
| ----------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `compliance​ControlId`        | String  | ID of the compliance control.                                                                                                                                                                                                          | Big, 65.0                | 65.0              |
| `complianceControl​VersionId` | String  | ID of the compliance control version.                                                                                                                                                                                                  | Big, 65.0                | 65.0              |
| `compliance​Message`          | String  | Reason a control passes or fails a compliance check.                                                                                                                                                                                   | Big, 65.0                | 65.0              |
| `errorId`                     | String  | ID of the error that's associated with the compliance control during evaluation.                                                                                                                                                       | Big, 65.0                | 65.0              |
| `errorMessage`                | String  | Message for the error that's associated with the compliance control during evaluation.                                                                                                                                                 | Big, 65.0                | 65.0              |
| `isCompliant`                 | Boolean | Indicates whether the control has passed the compliance check (`true`) or not (`false`).                                                                                                                                               | Big, 65.0                | 65.0              |
| `status`                      | String  | Compliance control status. Valid values are:<ul><li>`Error`</li><li>`Skipped`—If a compliance control version is in `Retired` state, the API ignores the control during the compliance evaluation request.</li><li>`Success`</li></ul> | Big, 65.0                | 65.0              |
