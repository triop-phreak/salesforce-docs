---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 709c773bb346132c6487224556b92cbcefa26d68cb18143765fda1dc64f15c34
title: VPL_CSRFetchcaseforAccounts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-csrfetchcaseforaccounts.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-csrfetchcaseforaccounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dc5cb4eb44bf2c7f0497c41be23b081ad69f64334e90137e86e6d08bc2d5f76
products:
  - Media
---

# VPL_CSRFetchcaseforAccounts

This Integration Procedure fetches the cases registered in the agent console for a particular customer.

## Sample Input


```nolang
{
    "InteractionId": "a1S4W000006A1fIUAS"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|InteractionId|Required|

## Sample Output


```nolang
{
  "GetCaseSummary": [
    {
      "Status": "New",
      "Owner": "Manju J",
      "CreatedBy": "Manju J",
      "CaseNumber": "00001036",
      "CaseId": "5004W00001ZmZQuQAN",
      "CaseDateOpened": "2020/12/18"
    }
  ]
}

```

## Called By

-   Flows:


    -   Agent console: Cases tab.


## Calls

-   Data Mapper: VPL-CSRCaseDetailsMedia


