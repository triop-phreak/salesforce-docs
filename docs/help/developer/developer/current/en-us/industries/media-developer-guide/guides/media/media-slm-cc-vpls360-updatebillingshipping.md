---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebc7e1ac4c575787d20945e5abb09abc9c59f13fe2f952dc395406ccaefe4525
title: VPLS360_updateBillingShipping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360-updatebillingshipping.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-updatebillingshipping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b9e870cdaf490afd883e55c1bc3269d7604108a812357291462f4d79bf12b11
products:
  - Media
---

# VPLS360_updateBillingShipping

This Integration Procedure processes the Google API Address record and updates the Account and Contact address fields.

## Sample Input


```nolang
{
    "billingAccountId": "0013t00001byeKyAAI",
    "result": {
        "address_components": [
            {
                "long_name": "Pisa",
                "short_name": "Pisa",
                "types": [
                    "locality",
                    "political"
                ]
            },
            {
                "long_name": "Pisa",
                "short_name": "Pisa",
                "types": [
                    "administrative_area_level_3",
                    "political"
                ]
            },
            {
                "long_name": "Province of Pisa",
                "short_name": "PI",
                "types": [
                    "administrative_area_level_2",
                    "political"
                ]
            },
            {
                "long_name": "Tuscany",
                "short_name": "Tuscany",
                "types": [
                    "administrative_area_level_1",
                    "political"
                ]
            },
            {
                "long_name": "Italy",
                "short_name": "IT",
                "types": [
                    "country",
                    "political"
                ]
            }
        ],
        "formatted_address": "Pisa, Province of Pisa, Italy"
    },
    "updateShipping": "TRUE"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|billingAccountId|Required|
|formatted_address|Required|
|result|Required|
|updateShipping|Required|

## Sample Output

On success, the values for BillingCity, BillingCountry, BillingPostalCode, BillingState, and BillingStreet are returned.

## Called By

-   Flows:


    -   Web shop : New User Onboarding

    -   Self care : Updating the Primary Address

-   Components:


    -   LWC: vplS360AccountSignup.js

    -   LWC: vplS360SelfCareAccountDetails.js

    -   LWC: vplS360SelfCareBillingDetails.js


## Calls

None.

