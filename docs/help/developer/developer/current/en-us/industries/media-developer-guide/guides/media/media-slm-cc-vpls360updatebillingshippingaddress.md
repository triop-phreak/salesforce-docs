---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db126f1435fd5ec792184cf5ded7a0133f3b1cef2eaa8965c94f6ca960bcf585
title: VPLS360UpdateBillingShippingAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360updatebillingshippingaddress.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360updatebillingshippingaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b0da3ae66c94af21d7e5312f40f815e91a1c51438a0a12479fa0526ac178d8e
products:
  - Media
---

# VPLS360UpdateBillingShippingAddress

This Integration Procedure is used to process the Google API address record and update the Account and Contact Address fields.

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


```nolang
{  "response": {
    "BillingCity": "Pisa",
    "BillingCountry": "Italy",
    "BillingPostalCode": "",
    "BillingState": "Tuscany",
    "BillingStreet": "Province of Pisa,Pisa"  
 },
  "ResponseStatus": true,
  "updateBillingAddress": {
    "success": false,
    "exception": "Invalid conversion from runtime type String to Boolean 522",
    "errorCode": "INVOKE-200",
    "error": "OK"
  },
"updateBillingAddressStatus": true,
  "SetStreet": {
    "street": "Province of Pisa,Pisa"  },
  "SetStreetStatus": true,
  "LoopBlock1": [
    {
      "DRTransform": {
        "Address": {
          "BillingCity": "Pisa"
        }
      },
      "DRTransformStatus": true,
      "LoopBlockIterationStatus": true,
      "LoopBlockIterationIndex": 1
    },
    {      
"DRTransform": {
        "Address": {
          "BillingStreet2": "Pisa"
        }
      },
      "DRTransformStatus": true,
      "LoopBlockIterationStatus": true,
      "LoopBlockIterationIndex": 2
    },
    {
      "DRTransform": {
        "Address": {
          "BillingStreet1": "Province of Pisa"
        }
      },
      "DRTransformStatus": true,
      "LoopBlockIterationStatus": true,
      "LoopBlockIterationIndex": 3
    },
    {
      "DRTransform": {
        "Address": {
          "BillingState": "Tuscany"
        }
      },
      "DRTransformStatus": true,
      "LoopBlockIterationStatus": true,
      "LoopBlockIterationIndex": 4
    },
    {
      "DRTransform": {
        "Address": {
          "BillingCountry": "Italy"
        }
      },
      "DRTransformStatus": true,
      "LoopBlockIterationStatus": true,
      "LoopBlockIterationIndex": 5
    }
  ],
"LoopBlock1Status": true,
  "DRtransformAddress": {
    "Address": [
      {
        "Value": "Pisa",
        "type": "locality"
      },
      {
        "Value": "Pisa",
        "type": "administrative_area_level_3"
      },
      {
        "Value": "Province of Pisa",
        "type": "administrative_area_level_2"
      },
      {
        "Value": "Tuscany",
        "type": "administrative_area_level_1"
      },
      {
        "Value": "Italy",
        "type": "country"
      }
    ]
  },
  "DRtransformAddressStatus": true,
  "SetInputAddress": {
    "AccountId": "0013t00001byeKyAAI",
    "Address": {
      "formatted_address": "Pisa, Province of Pisa, Italy",
      "address_components": [
        {
          "types": [
            "locality",
            "political"
          ],
          "short_name": "Pisa",
          "long_name": "Pisa"
        },
        {
          "types": [
            "administrative_area_level_3",
            "political"
          ],
          "short_name": "Pisa",
          "long_name": "Pisa"
        },
        {
          "types": [
            "administrative_area_level_2",
            "political"
          ],
          "short_name": "PI",
          "long_name": "Province of Pisa"
        },
        {
          "types": [
            "administrative_area_level_1",
            "political"
          ],
          "short_name": "Tuscany",
          "long_name": "Tuscany"
        },
        {
          "types": [
            "country",
            "political"
          ],
          "short_name": "IT",
          "long_name": "Italy"
        }
      ]
    },
    "updateShipping": "TRUE"
  },
  "SetInputAddressStatus": true,
  "options": {
    "useQueueableApexRemoting": false,
    "queueableChainable": false,
    "ignoreCache": true,
    "resetCache": false,
    "chainable": false
  },
  "updateShipping": "TRUE",
  "result": {
    "formatted_address": "Pisa, Province of Pisa, Italy",
    "address_components": [
      {
        "types": [
          "locality",
          "political"
        ],
        "short_name": "Pisa",
        "long_name": "Pisa"
      },
      {
        "types": [
          "administrative_area_level_3",
          "political"
        ],
        "short_name": "Pisa",
        "long_name": "Pisa"
      },
      {
        "types": [
          "administrative_area_level_2",
          "political"
        ],
        "short_name": "PI",
        "long_name": "Province of Pisa"
      },
      {
        "types": [
          "administrative_area_level_1",
          "political"
        ],
        "short_name": "Tuscany",
        "long_name": "Tuscany"
      },
      {
        "types": [
          "country",
          "political"
        ],
        "short_name": "IT",
        "long_name": "Italy"
      }
    ]
  },
  "billingAccountId": "0013t00001byeKyAAI"
}
```

## Called By

-   Flows:


    -   Web shop: New User Onboarding


## Calls

-   Data Mapper: DRTransformAddress

-   Data Mapper: DRTransform

-   Remote Action: updateBillingAddress


    -   Class: vlocity_cmt.MediaCmexAppHandler

    -   Method: updateBillingAddress


