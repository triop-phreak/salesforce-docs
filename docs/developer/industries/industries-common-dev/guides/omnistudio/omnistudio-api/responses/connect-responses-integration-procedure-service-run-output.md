---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c44618f0d196ecfe1977fb228fd5f13a3977f92c510ae5e732ffb33fd7dbdb4
title: Integration Procedure Execution Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-integration-procedure-service-run-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-integration-procedure-service-run-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86084c3ad409ce14bf21285a6b7fa6ea24c923daabe4d539d7b643ca00fd4286
products:
  - Industry Solutions
---

# Integration Procedure Execution Details

Output representation of the execution details of the integration procedure.

## JSON Example



```nolang
{
  "error": "Specify a valid IP name.",
  "response": [
    {
      "status": false
    }
  ],
  "status": "Error"
}
```

| Property Name | Type     | Description                                                                                                                                                                | Filter Group and Version | Available Version |
| ------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `error`       | String   | Error message if the execution of the integration procedure fails.                                                                                                         | Small, 64.0              | 64.0              |
| `response`    | String[] | List of responses for the execution of the integration procedures.                                                                                                         | Small, 64.0              | 64.0              |
| `status`      | String   | Execution status of the integration procedure. Valid values are:<ul><li>`Error`—Execution has failed due to an error.</li><li>`Success`—Execution is successful.</li></ul> | Small, 64.0              | 64.0              |
