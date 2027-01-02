---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7c7f1d943ccf040dae1a022bbf5df7e2c6e52a607491a5aaf2274ca1e482dcf
title: vpls360csr_ChangePersonalDetailsPreProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-changepersonaldetailspreprocess.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-changepersonaldetailspreprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c2b6eb9a2ee19acee25a8f0d935e3268ae119fb5b19d08dcc9f0b87303f0722
products:
  - Media
---

# vpls360csr_ChangePersonalDetailsPreProcess

This Integration Procedure is used in the agent console to change the personal details of an account.

## Sample Input


```nolang
{
    "interactionId": "a1S4W000006A1aIUAS"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|interactionId|Required|

## Sample Output


```nolang
{
  "InteractionNode": {
    "AccountId": "",
    "ContactId": "",
    "interactionId": "a1S4W000006A1aIUAS",
    "interactionTopicId": "a1R4W000004cw7ZUAQ"
  },
  "PersonalDetails": {
    "ShippingStreet": "Bangalore Urban",
    "ShippingState": "Karnataka",
    "ShippingCountry": "India",
    "ShippingCity": "Bengaluru",
    "BillingStreet": "Bangalore Urban",
    "BillingState": "Karnataka",
    "BillingCountry": "India",
    "BillingCity": "Bengaluru",
    "LastName": "Express",
    "FirstName": "Media",
    "ContactId": "0034W00002IR1JQQA1",
    "ContactEmail": "PSR@media.org"
  }
}

```

## Called By

-   Flows:


    -   Agent console: Change Personal Details of an Account

-   Components:


    -   Omniscript: vpls360csrChangePersonalDetails


## Calls

-   Data Mapper: vpls360csr-GetCustomerDetailsByContextId

-   Integration Procedure Action: VPL_CreateCustomerInteractionTopicInOS


