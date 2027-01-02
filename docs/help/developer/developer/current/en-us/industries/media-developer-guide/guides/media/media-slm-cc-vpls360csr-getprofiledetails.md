---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d8a58e660acf69c09b74926692fd4a7a0ee2e3588303918af6c7582858dab01
title: vpls360csr_GetProfileDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-getprofiledetails.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-getprofiledetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b73e12e0ae844b86aefada245f7be30839e0a7aa7b2684e9a73d427cec46f4c6
products:
  - Media
---

# vpls360csr_GetProfileDetails

This Integration Procedure is used in the agent console to get the profile details for an account.

## Sample Input


```nolang
{
    ""ContextId"": ""a1S4W000006A1eAUAS""
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|ContextId|Required|

## Sample Output


```nolang
{
  "CustomerDetails": {
    "Name": "John Day",
    "MailingStreet": "Bangalore Urban",
    "MailingState": "Karnataka",
    "MailingCity": "Bengaluru",
    "FirstName": "John",
    "Email": "psr74263724367246@media.org",
    "AccountStatus": "Active"
  }
}

```

## Called By

-   Flows:


    -   Agent Console: To get profile details of an account


## Calls

-   Data Mapper: vpls360csr-GetCustomerDetails


