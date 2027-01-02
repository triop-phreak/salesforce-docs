---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 788ab8c256d92ad04423cfeff3898dd7fc7b51ce864ccccb609d95ebab924a04
title: vpls360csr-TransformPersonalDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-transformpersonaldetails.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-transformpersonaldetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8229d3f563417fffb1715d25e439989e0fd92b6fb462ce473e1fc7b0c431286
products:
  - Media
---

# vpls360csr-TransformPersonalDetails

This Omnistudio Data Mapper transforms the personal details of an account.

## Sample Input


```nolang
{
  "PersonalDetails": {
    "BillingCity": "Acc Bill City",
    "BillingCountry": "Acc Bill Country",
    "BillingPostalCode": "560001",
    "BillingState": "Acc Bill State",
    "BillingStreet": "Acc Bill Street",
    "ContactEmail": "wwjr@bb.com",
    "ContactId": "0034W00002H1vyAQAR",
    "ContactPhone": "1231231231",
    "FirstName": "Walter",
    "LastName": "White1",
    "Salutation": "Mr.",
    "ShippingCity": "Acc Ship City",
    "ShippingCountry": "Acc Ship Country",
    "ShippingPostalCode": "560002",
    "ShippingState": "Acc Ship State",
    "ShippingStreet": "Acc Ship Street"
  }
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|PersonalDetails|Required|

## Sample Output


```nolang
{
  "ShippingAddress": "Acc Ship Street Acc Ship City Acc Ship State 560002 Acc Ship Country",
  "BillingAddress": "Acc Bill Street Acc Bill City Acc Bill State 560001 Acc Bill Country",
  "ShippingZipCode": "560002",
  "ShippingStreet": "Acc Ship Street",
  "ShippingState": "Acc Ship State",
  "ShippingCountry": "Acc Ship Country",
  "ShippingCity": "Acc Ship City",
  "Salutation": "Mr.",
  "LastName": "White1",
  "FirstName": "Walter",
  "ContactPhone": "1231231231",
  "ContactId": "0034W00002H1vyAQAR",
  "ContactEmail": "wwjr@bb.com",
  "BillingZipCode": "560001",
  "BillingStreet": "Acc Bill Street",
  "BillingState": "Acc Bill State",
  "BillingCountry": "Acc Bill Country",
  "BillingCity": "Acc Bill City"
}
```

## Called By

-   Workflow:


    -   LWC:


        -   Integration Procedure:


