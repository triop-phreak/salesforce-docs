---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ccea598826a7f706172cfc4ae14bcf6f13f781d14d048673df4330797bd8bf6
title: VPLS360_ticket
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360-ticket.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-ticket.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c28cbb15bef7b0e36475afb28b648a046cd56dfc70d7b40f2d340d4b1c4934cc
products:
  - Media
---

# VPLS360_ticket

This Integration Procedure shows details of the cases associated with a particular account.

## Sample Input


```nolang
{
    "userId": "0054W00000DUGcd"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|userId|Required|

## Sample Output


```nolang
{
  "Case": [
    {
      "Subject": "Testing",
      "Status": "New",
      "CreatedDate": "2020-12-21T06:53:59.000Z",
      "CaseNumber": "00001037"
    },
    {
      "Subject": "Unable to view channels",
      "Status": "New",
      "CreatedDate": "2020-12-18T13:24:55.000Z",
      "CaseNumber": "00001035"
    }
  ]
}
```

## Called By

-   Flows:


    -   Self care: Support Page, Case Details

-   Components:


    -   LWC: vplS360SelfCareSupportDetails.js


## Calls

-   Data Mapper: FetchAccountMasterDetails


