---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca1063e6618b6c9fb863974a061693090bd43ec8984aea122afd04bc73c66d75
title: VPL360_UpdateUserData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-updateuserdata.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-updateuserdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfb255f4b44c22340dd551c40353478fd66eb9a71343fbbe009159bb645d6f28
products:
  - Media
---

# VPL360_UpdateUserData

This Omnistudio Data Mapper loads or updates user details and returns the IDs of the updated records.

## Sample Input


```nolang
{
  "accountId": "0014W00002BvqD1QAJ",
  "contactId": "0034W00002KWZBwQAP",
  "email": "jhn@test.com",
  "firstName": "Jhonny",
  "lastName": "Villiers",
  "userId": "0054W00000DUQ68"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|accountId|Required|
|contactId|Required|
|email|Required|
|firstName|Required|
|lastName|Required|
|userId|Required|

## Sample Output


```nolang
1- Contact: 0034W00002KWZBwQAP
2- Account: 0014W00002BvqD1QAJ
3- User: 0054W00000DUQ68QAH
```

## Called By

-   Workflow: Self care Account Update


    -   LWC: vplS360SelfCareAccountDetails.js


        -   Integration Procedure: VPL360_UpdateAccountDetails


