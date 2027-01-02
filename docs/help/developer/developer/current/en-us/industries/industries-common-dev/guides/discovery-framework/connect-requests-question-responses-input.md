---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46fe4aeee6213d81ad66d0011cda63a80035d9d9334eaeee7cbfd309caa01144
title: Question Responses Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-requests-question-responses-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-question-responses-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0781859cdcd4b609e448cddc81974dc2c1e71783017d49357525b2854d9209fd
products:
  - Industry Solutions
---

# Question Responses Input

Input for assessment question responses.

## JSON Example

The properties under `questionResponses` are in the following format:



```nolang
{
  "questionResponses": {
    "ELEMENT_API_NAME OR ASSESSMENT_QUESTION UNIQUE_INDEX 1": "value",
    "ELEMENT_API_NAME OR ASSESSMENT_QUESTION UNIQUE_INDEX 2": {
      "CHILD_ELEMENT_API_NAME OR QUESTION UNIQUE_INDEX 1": "value",
      "CHILD_ELEMENT_API_NAME OR QUESTION UNIQUE_INDEX 2": "value",
     ...
    }
  }
}
```

For example:



```nolang
{
  "questionResponses": {
    "ootb__DF_API_MSelect1": "Y;N",
    "ootb__DF_API_MSelect2": "1;2;3",
    "ootb__DF_API_RG1": {
      "ootb__DF_API_Radio1": "Y",
      "ootb__DF_API_Radio2": "N",
      "ootb__DF_API_Radio3": "M"
    },
    "ootb__DF_API_Text": "TestingDF",
    "ootb__DF_API_Select1": "1",
    "ootb__DF_API_Select2": "w",
    "ootb__DF_API_EditBlock2": {
      "ootb__DF_API_Int": 5
    },
    "ootb__DF_API_Boolean": true,
    "ootb__DF_API_Formula": true
  }
}
```

## Properties

| Name                 | Type                 | Description                             | Required or Optional | Available Version |
| -------------------- | -------------------- | --------------------------------------- | -------------------- | ----------------- |
| `question​Responses` | Map\<String, Object> | Responses map for Assessment Questions. | Optional             | 60.0              |
