---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a87ee94f600cd0f5269eca0e6bc90632f596fdef2aa84c1a9ae99a2a6d627189
title: Case Programs (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/resources/connect-resources-add-case-programs.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-add-case-programs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7263f3807becf1637951526bf1fed6a8bbb499ef6a1fb75d4841c3f352557c2f
products:
  - Nonprofit
---

# Case Programs (POST)

Create case programs.

## Resource



```nolang
/connect/program-mgmt/case-programs/${caseId}
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect​​/program-mgmt/case-programs/${caseId}
```

## Available Version

57.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang

{
  "caseProgramRequest": {
    "programIds": [
      "11Wxx0000004F0WEAU",
      "11Wxx0000004F0WEBQ"
    ]
  }
}
```

### Properties

| Name                 | Type     | Description                            | Required or Optional | Available Version |
| -------------------- | -------- | -------------------------------------- | -------------------- | ----------------- |
| `caseProgramRequest` | String[] | The list of case programs to be added. | Required             | 57.0              |

## Response Body for POST

[Case Programs Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-case-programs-output.md)
