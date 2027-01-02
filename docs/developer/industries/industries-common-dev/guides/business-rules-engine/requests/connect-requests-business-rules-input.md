---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7064f7cb9b84613a32823514b02a5bc264997232cc69db0ed85782d8c878f367
title: Business Rules Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-business-rules-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-business-rules-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc87f72551bc2e26b38c87894372a6768c3caddf419cb7feff9915e632c638d1
products:
  - Industry Solutions
---

# Business Rules Input

Input representation of an expression set.

## JSON Example



```nolang
{
  "inputs": [
    {
      "age": "25",
      "state": "CA",
      "PatientId": "001xx000003GYjnAAG"
    }
  ],
  "options": {
    "effectiveDate": "2022-12-03T10:15:30Z",
    "useDatesOnly": "true",
    "actionContextCode": "9QLxx0000004C92GAE",
    "explainabilitySpecName": "ES_One_Explainability"
  }
}
```



```nolang
{
  "inputs": [
    {
      "age": "25",
      "state": "CA",
      "PatientId":"001xx000003GYjnAAG",
      "__actionContextCode":"001xx000003GYjnAAG"
    }
  ],
  "options": {
    "effectiveDate": "2022-12-03T10:15:30Z",
    "useDatesOnly": "true"
  }
}

```

**note:** You can use more than one `actionContextCode` for multiple sets of inputs, passed in a single API call.

## Properties

| Name      | Type                                                        | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Required or Optional | Available Version |
| --------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `inputs`  | Map\<String, Object>[]                                      | List of inputs passed to an expression set. An input may contain multiple variables. <br>Note:<br><ul><li>If the expression set uses a field alias as a variable, append Id to the object alias to which the field alias belongs, and pass the ID of the source object linked to the object alias.</li><li>If the expression set uses a context definition, append Id to the context definition developer name and pass the context ID as the value.</li></ul> | Required             | 55.0              |
| `options` | [Expression Set Options Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-options.md) | The options for executing an expression set.                                                                                                                                                                                                                                                                                                                                                                                                                   | Optional             | 55.0              |
