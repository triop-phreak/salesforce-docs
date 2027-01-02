---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7177078d56a43740e472401c13439183e419d5fff660088466447b16713960e5
title: VPL360_ExtractAccountForUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-extractaccountforuser.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-extractaccountforuser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 865b2a98e201c07fe557e4db6c20874b5379245651eb218bec37d210b1e7f65a
products:
  - Media
---

# VPL360_ExtractAccountForUser

This Integration Procedure fetches the account address, payment method, case details and user details for the specified user.

## Sample Input


```nolang
{
	"userId": "0054W00000CRwmKQAT"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|UserId|Required|

## Sample Output


```nolang
{
  "Account": {
    "shipping": {
      "street": "3493,County Road 4100,Montgomery County",
      "state": "Kansas",
      "postalCode": "67301",
      "country": "United States",
      "city": "Independence"
    },
    "billing": {
      "street": "224,South 16th Street,Montgomery County",
      "state": "Kansas",
      "postalCode": "67301",
      "country": "United States",
      "city": "Independence"
    },
    "phone": "+1-515-516-0624"
  },
  "Payment": [
    {
      "PaymentId": "a3Q4W000000gXzSUAU"
    }
  ],
  "Case": [
    {
      "Subject": "Problem with device",
      "Status": "New",
      "CreatedDate": "2020-11-11T14:38:37.000Z",
      "CaseReason": "Wrong set-up",
      "CaseNumber": "00001030"
    }
  ],
  "User": {
    "lastName": "Smith",
    "firstName": "John",
    "email": "johnsmith@example.com",
    "Id": "0054W00000CRxFqQAL",
    "ContactId": "0034W00002IRPRSQA5",
    "AccountId": "0014W00002AFIFRQA5"
  }
}

```

## Called By

-   Flows:


    -   Web Shop: Post user registration

    -   Self Care: Self care landing page

-   Components:


    -   LWC: vplS360AccountSignup.js

    -   LWC: vplS360SelfCareAccountDetails.js

    -   LWC: vplS360SelfCareConfirmOtc.js


## Calls

-   Data Mapper: FetchAccountMasterDetails


