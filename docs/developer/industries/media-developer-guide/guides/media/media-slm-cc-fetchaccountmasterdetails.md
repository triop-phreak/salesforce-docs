---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1250544518bcc8d7582b8ffe841f769f1fdf1746ef4196d7a41bcbf48a848535
title: FetchAccountMasterDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-fetchaccountmasterdetails.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-fetchaccountmasterdetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e546b16ee13e01c82de6728eee34e57d409f4b4ac749a10f1d7d03802a4994a
products:
  - Media
---

# FetchAccountMasterDetails

This Omnistudio Data Mapper is used to fetch account details for a custom account.

## Sample Input


```nolang
{
    "userId": "0054W00000CRfy1QAD"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|userId|Required|

## Sample Output


```nolang
{
  "Account": {
    "shipping": {
      "street": "Kullu",
      "state": "Himachal Pradesh",
      "postalCode": "175105",
      "country": "India",
      "city": "Kasol"
    },
    "billing": {
      "street": "Kullu",
      "state": "Himachal Pradesh",
      "postalCode": "175105",
      "formattedAddress": "Kasol, Himachal Pradesh 175105, India",
      "country": "India",
      "city": "Kasol"
    }
  },
  "Asset": [
    {
      "AssetCreatedDate": "2020-11-10T05:21:11.000Z"
    }
  ],
  "Case": [
    {
      "Subject": "Testing",
      "Status": "New",
      "CreatedDate": "2020-11-11T14:38:37.000Z",
      "CaseReason": "User didn't attend training",
      "CaseNumber": "00001030"
    }
  ],
  "Payment": [
    {
      "PaymentId": "a3Q4W000000gXHDUA2",
      "ExpirationYear": "2034",
      "ExpirationMonth": "9",
      "CardNumber": "4242424242424242"
    }
  ],
  "User": {
    "lastName": "Jay1",
    "firstName": "Manju1",
    "email": "manju2@gmail.com",
    "Id": "0054W00000CRfy1QAD",
    "ContactId": "0034W00002GdStUQAV",
    "AccountId": "0014W000029yRBAQA2"
  }
}

```

## Called By

-   Flows:


    -   Webshop: Post User registration

    -   SelfCare: Selfcare landing page

-   Components:


    -   LWC: vplS360AccountSignup.js

    -   LWC: vplS360SelfCareAccountDetails.js

    -   LWC: vplS360SelfCareConfirmOtc.js

    -   Integration Procedure: VPL360_ExtractAccountForUser


