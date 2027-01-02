---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cb080bffd394a391457c2b44c1c8f2684b1dbb933081f68e7690232387e8c64
title: Case Programs Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/requests/connect-requests-case-programs-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-case-programs-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e35ee153b3844ad23c50b5fa561eabf9e6abe55ebc820891f96859b4915f1bcf
products:
  - Nonprofit
---

# Case Programs Input

Input representation of the request to add case programs to a benefit session.

## JSON Example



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

## Properties

| Name                 | Type     | Description                            | Required or Optional | Available Version |
| -------------------- | -------- | -------------------------------------- | -------------------- | ----------------- |
| `caseProgramRequest` | String[] | The list of case programs to be added. | Required             | 57.0              |
