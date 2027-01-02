---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a5beb389f042f1603979818cd9bf92f5ffdcc2bd78900dc335e2b145d6de8a2
title: VPL-CSRCaseDetailsMedia
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-csrcasedetailsmedia.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-csrcasedetailsmedia.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d71b42c824e5e9a427a99130dfa0ff425d5359c56fcd5c25a3484d62eb01c7a
products:
  - Media
---

# VPL-CSRCaseDetailsMedia

This Omnistudio Data Mapper extracts the cases registered for the specified account or interaction ID.

## Sample Input


```nolang
{
    "InteractionId": "a1S4W000006A1ZyUAK"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|InteractionId|Required|

## Sample Output


```nolang
{
  "Case": [
    {
      "Status": "New",
      "Owner": "Manju J",
      "CreatedBy": "Manju J",
      "CaseNumber": "00001037",
      "CaseId": "5004W00001ZmbhNQAR",
      "CaseDateOpened": "2020/12/21"
    },
    {
      "Status": "New",
      "Owner": "Manju J",
      "CreatedBy": "Manju J",
      "CaseNumber": "00001035",
      "CaseId": "5004W00001ZmZRXQA3",
      "CaseDateOpened": "2020/12/18"
    }
  ]
}
```

## Called By

-   Workflow: Agent console. Cases Tab


    -   Integration Procedure: VPL_CSRFetchcaseforAccounts


