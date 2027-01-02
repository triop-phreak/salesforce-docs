---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 143dcf84ea23426422a5c1dbf93f32e11524b453fe9a220e7d6f9e61212614b1
title: vpls360Csr-UpdateEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-updateemail.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-updateemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcdb82e6331a484d63175d9ba11779bb035207440425bef45155038436e493a0
products:
  - Media
---

# vpls360Csr-UpdateEmail

This Omnistudio Data Mapper loads or updates the email address of a user, and returns the IDs for the updated records.

## Sample Input


```nolang
{
  "ContactId": "0034W00002H1vyAQAR",
  "EmailDetails": {
    "Email": "WalterWinner@BB.com"
  }
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|ContactId|Required|
|Email|Required|
|EmailDetails|Required|

## Sample Output


```nolang
1- User: 0054W00000DGUoNQAX
2- Contact: 0034W00002H1vyAQAR
```

## Called By

-   Workflow: Agent console Personal Details


    -   Omniscript: vpls360csr_UpdatePersonalDetails


        -   Integration Procedure: vpls360csr_UpdatePersonalDetails


