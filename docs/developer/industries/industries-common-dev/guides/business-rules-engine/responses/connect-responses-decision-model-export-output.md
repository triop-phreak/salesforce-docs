---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5283bca0cce884ce748137f219ba2148ba13e93d52d1e21319173f72fe204a3d
title: Decision Model Export Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-model-export-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-model-export-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 240951b423be4da08dad5a87b1c03d65a4ef85aaabce700202a2d0ecbf13f2f8
products:
  - Industry Solutions
---

# Decision Model Export Output

Output representation of a completed DMN (Decision Model Notation) export request.

## JSON Example



```nolang
{
   "message":"OK",
   "success":true,
   "errors":[
      {
         "errorCode":"BAD_REQUEST",
         "errorMessage":"We couldn’t find this record. Specify a valid ID for decisionModelEntityIds parameter.",
         "recordId":"0lNRO00000004fsdfAA"
      }
   ]
}
```

## Properties

| Property Name | Type                                                                              | Description                                                                    | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `errors`      | [Decision Model Export Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-model-export-error.md)[] | List of errors corresponding to a failed export request.                       | Small, 58.0              | 58.0              |
| `message`     | String                                                                            | Response message from the completed export request.                            | Small, 58.0              | 58.0              |
| `success`     | Boolean                                                                           | Indicates whether the export request was successful (`true`) or not (`false`). | Small, 58.0              | 58.0              |
