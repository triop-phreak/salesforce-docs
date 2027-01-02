---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b790a662624bac67169b27369477afd53187ab560336cec2c0d2346229332673
title: Integration Procedure Service Run Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-integration-procedure-service-run-options.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-service-run-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 184ae22095f186a3aec5c0ca1ee795d6f1642c2d3850b5b8fcab37db9d609954
products:
  - Industry Solutions
---

# Integration Procedure Service Run Options

Input representation of the optional parameters to customize and refine the execution of the integration procedure.

## JSON Example



```nolang
{
  "options": {
    "ignoreCache": false,
    "resetCache": true
  }
}
```

## Properties

| Name                        | Type    | Description                                                                                                                                                                                                                                                                                                                                                                           | Required or Optional | Available Version |
| --------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `chainable`                 | Boolean | Indicates whether the integration procedure is executed in multiple chained calls (`true`) or as a single call (`false`).<br>If the `chainable` property is set to `true`, the integration procedure automatically splits into smaller, sequentially executed pieces to avoid exceeding Salesforce governor limits or configured timeout thresholds.<br>The default value is `false`. | Optional             | 64.0              |
| `ignoreCache`               | Boolean | Indicates whether to ignore the cache during the execution of the integration procedure (`true`) or not (`false`).<br>The default value is `false`.                                                                                                                                                                                                                                   | Optional             | 64.0              |
| `isDebug`                   | Boolean | Indicates whether to display the debugging details in the response (`true`) or not (`false`).<br>The default value is `false`.                                                                                                                                                                                                                                                        | Optional             | 64.0              |
| `queueable​Chainable`       | Boolean | Indicates whether the integration procedure executes the multiple chained calls asynchronously in the background as a queueable job (`true`) or not (`false`).<br>The default value is `false`.                                                                                                                                                                                       | Optional             | 64.0              |
| `resetCache`                | Boolean | Indicates whether to reset the cache during the execution of the integration procedure (`true`) or not (`false`).<br>If set to `true`, data will be fetched from the database instead of the cache.<br>The default value is `false`.                                                                                                                                                  | Optional             | 64.0              |
| `shouldSend​LegacyResponse` | Boolean | Indicates whether response is displayed in the legacy Apex object format (`true`) or not (`false`).<br>The default value is `false`.                                                                                                                                                                                                                                                  | Optional             | 64.0              |
| `useFuture`                 | Boolean | Indicates whether the integration procedure should run asynchronously as a fire-and-forget Apex job without returning a response (`true`) or not (`false`).<br>The default value is `false`.                                                                                                                                                                                          | Optional             | 64.0              |
| `useQueueable`              | Boolean | Indicates whether the integration procedure should run asynchronously by using a queueable Apex job that returns a job ID in the response (`true`) or not (`false`).<br>The default value is `false`.                                                                                                                                                                                 | Optional             | 64.0              |
| `useQueueable​ApexRemoting` | Boolean | Indicates whether to run the operation in a queueable Apex job with no chaining (`true`) or not (`false`).<br>The default value is `false`.                                                                                                                                                                                                                                           | Optional             | 64.0              |
| `vlcApex​Response`          | Boolean | Indicates whether the response payload must be displayed (`true`) or not (`false`).<br>If set to `true`, the response payload is displayed that contains the fields, such as `vlcStatus`, `vlcIPData`, and `vlcMessage` to manage and track the execution state of a chainable process.<br>The default value is `false`.                                                              | Optional             | 64.0              |
| `vlcIPData`                 | String  | Unique key that represents the saved execution state of a chainable integration procedure.<br>This key is included in the subsequent calls to resume processing from where the execution of the integration procedure left off.                                                                                                                                                       | Optional             | 64.0              |
| `vlcMessage`                | String  | Contains error messages or additional information that's returned by the integration procedure. <br>The value is `null` if there are no messages returned by the integration procedure.                                                                                                                                                                                               | Optional             | 64.0              |
| `vlcStatus`                 | String  | Current status of the execution process of the integration procedure.                                                                                                                                                                                                                                                                                                                 | Optional             | 64.0              |
