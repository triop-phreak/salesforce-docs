---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90090bfb37dce356581ef4db3052a4d6c8f2256ef2cc5da5bc53c222f7d57566
title: Data Mapper Execution Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-data-mapper-execution-response-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-data-mapper-execution-response-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de1fa7cfbf15658c9f7eb6334de3c15ef95bfa48acc12cade5a5ea81762ae117
products:
  - Industry Solutions
---

# Data Mapper Execution Response

Output representation of the response with error message, status, and response type.

## JSON Example



```nolang
{
  "response": [
    {
      "error": "Specify a Data Mapper name",
      "response": [
        {
          "status": false
        }
      ],
      "responseType": "JSON"
    }
  ]
}
```

## Properties

| Property Name  | Type   | Description                                                             | Filter Group and Version | Available Version |
| -------------- | ------ | ----------------------------------------------------------------------- | ------------------------ | ----------------- |
| `error`        | String | Error message if the execution fails for the input.                     | Small, 64.0              | 64.0              |
| `response`     | String | Execution response corresponding to the custom input in JSON format.    | Small, 64.0              | 64.0              |
| `responseType` | String | Format of the execution response, such as JSON, XML, or a custom class. | Small, 64.0              | 64.0              |
