---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e943689d74bf02f48b35c27592c038a8337dbf06cff35784460e1cbc0d0a4db
title: VPLS360_CreateStripeCustomer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360-createstripecustomer.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-createstripecustomer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e129bf2db3c279d5bc3cde6e140daee4fe440e3dab4e49a1a53a34b2f6a2444
products:
  - Media
---

# VPLS360_CreateStripeCustomer

This Integration Procedure creates a new customer in the Payment Gateway (Stripe).

## Sample Input


```nolang
{
    "Email": "testing@gmail.com",
    "FirstName": "David",
    "LastName": "Warner",
    "UserId": "0054W00000DGUpPQAX"
}	

```

|Parameter|Required/Optional|
|---------|-----------------|
|Email|Required|
|FirstName|Required|
|LastName|Required|
|UserId|Required|

## Sample Output


```nolang
:: Stripe Customer successfully created.StatusCode :: 200

```

## Called By

-   Flows:


    -   Web shop : New User Onboarding

-   Components:


    -   LWC: VplS360AccountSignup


## Calls

-   Data Mapper:


    -   VPL360-DRFetchStripeCustId

-   Data Mapper: DRsaveStripeCustomer

-   HTTP Action: CreateCustomer


