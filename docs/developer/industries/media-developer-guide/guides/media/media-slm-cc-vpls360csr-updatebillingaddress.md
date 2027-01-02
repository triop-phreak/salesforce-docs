---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63a7d7932beb4ebdd64833319e21dee85dc10d3565bcd3419daf2c7809d55277
title: vpls360csr-UpdateBillingAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-updatebillingaddress.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-updatebillingaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74e0935f590a21e13ccc86e142667814aa303c0431721398bd169b130ac27bcc
products:
  - Media
---

# vpls360csr-UpdateBillingAddress

This Omnistudio Data Mapper loads or updates the billing address for an account.

## Sample Input


```nolang
{
  "BillingAddress": {
    "BillingCity": "bilCty4",
    "BillingCountry": "bilCnt4",
    "BillingState": "bilStt4",
    "BillingStreet": "billStr4",
    "BillingZipCode": "123124"
  },
  "BillingAddressChange": "true",
  "ContactId": "0034W00002H1vyAQAR",
  "ShippingAddress": {
    "ShippingCity": "shpCty",
    "ShippingCountry": "shpCnt",
    "ShippingState": "shpStt",
    "ShippingStreet": "shpStr",
    "ShippingZipCode": "555666"
  }
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|BillingAddress|Required|
|BillingAddressChange|Required|
|BillingCity|Required|
|BillingCountry|Required|
|BillingState|Required|
|BillingStreet|Required|
|BillingZipCode|Required|
|ContactId|Required|
|ShippingAddress|Required|
|ShippingCity|Required|
|ShippingCountry|Required|
|ShippingState|Required|
|ShippingStreet|Required|
|ShippingZipCode|Required|

## Sample Output


```nolang
1- Account: 0014W000029kBVyQAM
2- Contact: 0034W00002H1vyAQAR
```

## Called By

-   Workflow: Agent console Personal Details


    -   Omniscript: vpls360csr_UpdatePersonalDetails


        -   Integration Procedure: vpls360csr_UpdatePersonalDetails


