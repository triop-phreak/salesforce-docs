---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9337c7d82295105f63f50c63913860232814cf6d9536ad81c38102c6ecc4c1a5
title: vpls360csr-GetCustomerDetailsByContextId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-getcustomerdetailsbycontextid.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-getcustomerdetailsbycontextid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4c0f8d90fa225fbc6aa839965c62f92001b36263ac68b3595c3732507736e00
products:
  - Media
---



# vpls360csr-GetCustomerDetailsByContextId

This Omnistudio Data Mapper is used in the agent console to fetch customer details.

## Sample Input


```nolang
{
    "ContextId": "a1S4W000006A1ZyUAK"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|ContextId|Required|


## Sample Output


```nolang
{
  "ShippingStreet": "abc",
  "ShippingState": "abc",
  "ShippingPostalCode": "123123",
  "ShippingCountry": "abc",
  "ShippingCity": "abc",
  "BillingStreet": "abc",
  "BillingState": "abc",
  "BillingPostalCode": "123123",
  "BillingCountry": "abc",
  "BillingCity": "abc",
  "LastName": "Villiers",
  "FirstName": "Jhonny",
  "ContactPhone": "1231231231",
  "ContactId": "0034W00002KWZBwQAP",
  "ContactEmail": "jhn@test.com"
}
```

## Called By

-   Workflow: Agent console Change Personal Details of an Account


    -   Omniscript: vpls360csrChangePersonalDetails


        -   Integration Procedure: vpls360csr_ChangePersonalDetailsPreProcess


