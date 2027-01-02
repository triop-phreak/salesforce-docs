---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0600c6bce23b288078bb4b08e8599e12c01ba8319643150d5656b0e45babf3f4
title: Explainability Action Logs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/decision-explainer/responses/connect-responses-explainability-action-logs.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-explainability-action-logs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0975d16f076c9f117223f3f2480d87e9f93e3af51cf740fcbb27d6a7af1c4da
products:
  - Industry Solutions
---

# Explainability Action Logs

Output representation of the list of Explainability action logs.

## JSON Example



```nolang
{
   "actionLogs" : [ {
      "actionContextCode" : "001x0000005DmI3AAK",
      "actionLog" : “{This is a sample action log data.}”,
      "applicationLogDate" : "Mon Dec 06 10:29:35 GMT 2021",
      "applicationSubtype" : "AST1",
      "applicationType" : "0",
      "name" : "EAD1",
      "processType" : "BPT1"
   }, {
      "actionContextCode" : "001x0000005DmI3AAK",
      "actionLog" : “{This is a sample action log data.}”,
      "applicationLogDate" : "Mon Dec 06 15:21:09 GMT 2021",
      "applicationSubtype" : "AST1",
      "applicationType" : "0",
      "name" : "EAD1",
      "processType" : "BPT1"
   } ],
   "queryMore" : ""
}
```

## Properties

| Property Name | Type                                                                                        | Description                                                                                                | Filter Group and Version | Available Version |
| ------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `actionLogs`  | [Explainability Action Log Detail](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-explainability-action-log-detail.md)[] | Represents the list of explainability action logs.                                                         | Small, 54.0              | 54.0              |
| `queryMore`   | String                                                                                      | A string that can be passed to the next call to fetch the next batch of explainability action log records. | Small, 54.0              | 54.0              |
