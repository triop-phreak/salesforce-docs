---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44e0eb5aaf51221f99a250511db5efb62081ae443f3247a1975b3c6afbb66bc0
title: vpls360csr-UpdatePhone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-updatephone.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-updatephone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 305c719dc5faadbe7543d4096dbd43d9c782fde585049b49eae32d2ab14444d4
products:
  - Media
---

# vpls360csr-UpdatePhone

This Omnistudio Data Mapper loads or updates the phone number of a user, and returns the IDs for the updated records.

## Sample Input


```nolang
{
"AccountId":"0014x000009RJ95AAG",
"ContactId" :"0034x000006y811AAA",
"PhoneDetails":{
  "ContactPhone" :"829000289989"
}
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|ContactId|Required|
|ContactPhone|Required|
|PhoneDetails|Required|

## Sample Output


```nolang
1- Contact: 0034x000006y811AAA
```

## Called By

-   Workflow: Agent console Personal Details


    -   Omniscript: vpls360csr_UpdatePersonalDetails


        -   Integration Procedure: vpls360csr_UpdatePersonalDetails


