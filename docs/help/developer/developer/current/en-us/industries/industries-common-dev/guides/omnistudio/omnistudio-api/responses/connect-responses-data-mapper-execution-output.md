---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91eca1d3ef7cf0f83681a7706d0cb50d0f61053fc7ec86271d122b63a948862b
title: Data Mapper Execution Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-data-mapper-execution-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-data-mapper-execution-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55f73a5079f37ba587d3cc5db3604625399b553ae057f68e44310f28f940fd6c
products:
  - Industry Solutions
---

# Data Mapper Execution Details

Output representation of the execution details of a data mapper.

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
  ],
  "status": "Success"
}
```

## Properties

| Property Name | Type                                                                                            | Description                                                                                                                                                                              | Filter Group and Version | Available Version |
| ------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `error`       | String                                                                                          | Error message if the execution fails.                                                                                                                                                    | Small, 64.0              | 64.0              |
| `response`    | [Data Mapper Execution Response](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-data-mapper-execution-response-output.md) [] | List of responses corresponding to the custom inputs that are provided during the data mapper execution.                                                                                 | Small, 64.0              | 64.0              |
| `status`      | String                                                                                          | Execution status of the data mapper. Valid values are:<ul><li>`Error`—Data mapper execution has failed due to an error.</li><li>`Success`—Data mapper execution is successful.</li></ul> | Small, 64.0              | 64.0              |
