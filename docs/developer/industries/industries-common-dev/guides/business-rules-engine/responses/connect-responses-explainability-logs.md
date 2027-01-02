---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06ec450c23b07b95bca57d2c78cc66209c3ea5809975819abf5359eb9c23e1f0
title: Explainability Logs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-explainability-logs.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-explainability-logs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fa30846ef0bf07e4b2fb569d1c80a96f52b1e4672234bfc52ddd10165f01b1a
products:
  - Industry Solutions
---

# Explainability Logs

Output representation of the list of explainability action logs.

## JSON Example



```nolang
{
  "actionLogs": [
    {
      "actionContextCode": "001x0000005SdzIAAS",
      "actionLog": "{This is a sample action log data.}",
      "applicationLogDate": "Mon Aug 01 10:29:35 GMT 2022",
      "applicationSubtype": "ASD1",
      "applicationType": "0",
      "name": "EAD1",
      "processType": "BPT1"
    }
  ],
  "queryMore": " "
}
```

## Properties

| Property Name | Type                                                                          | Description                                                                                         | Filter Group and Version | Available Version |
| ------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `actionLogs`  | [Explainability Log Detail](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-explainability-log-detail.md)[] | The list of explainability logs that matches the search criteria.                                   | Small, 56.0              | 56.0              |
| `queryMore`   | String                                                                        | A string that can be passed to the next call to fetch the next batch of explainability log records. | Small, 56.0              | 56.0              |
