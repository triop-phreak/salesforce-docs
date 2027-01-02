---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dfe24ee97c0deebe7a824ff91633465a8db70dc3c67b8097b9f357dc7bf96ff
title: vpls360csr-UpdateAccountName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-updateaccountname.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-updateaccountname.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e296d6d52af1f4a292391464fc03f9f82e8053d1dfd5e2e5598d1398d0bbad44
products:
  - Media
---

# vpls360csr-UpdateAccountName

This Omnistudio Data Mapper loads or updates the first name and last name of a user, and returns the IDs for the updated records.

## Sample Input


```nolang
{
  "ContactId": "0034W00002H1vyAQAR",
  "NameDetails": {
    "FirstName": "WalterWin",
    "LastName": "White",
    "Salutation": "Mr."
  }
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|ContactId|Required|
|FirstName|Required|
|LastName|Required|
|NameDetails|Required|
|Salutation|Required|

## Sample Output


```nolang
1- User: 0054W00000DGUoNQAX
2- Account: 0014W000029kBVyQAM
3- Contact: 0034W00002H1vyAQAR
```

## Called By

-   Workflow: Agent console Personal Details


    -   Omniscript: vpls360csr_UpdatePersonalDetails


        -   Integration Procedure: vpls360csr_UpdatePersonalDetails


Data Map

