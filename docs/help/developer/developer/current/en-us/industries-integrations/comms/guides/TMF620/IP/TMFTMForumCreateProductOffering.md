---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9948f74f2b5b4bebc23ce1489fa30d32cba04a993392768e671fd2e868d2faa6
title: TMFTMForumCreateProductOffering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumCreateProductOffering.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumCreateProductOffering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 189d3100edf1ed9c03241fe0a3cfc9440538ba0ad477308c9ff3550a925102c4
products:
  - Communications
---
# TMFTMForumCreateProductOffering

This IP is used to invoke the TM Forum API to create product offering.

## Input JSON

```@json
{
    "productOfferingPrice": [
        {
            "priceAlteration": {
                "price": {
                    "taxIncludedAmount": {
                        "value": 3,
                        "unit": "USD"
                    }
                },
                "priceType": "Adjustment",
                "validFor": {
                    "endDateTime": "2022-08-25T00:00:00Z",
                    "startDateTime": "2022-05-23T00:00:00Z"
                },
                "name": "Recurring Monthly Price for Business Firewall"
            },
            "price": {
                "taxIncludedAmount": {
                    "value": 55,
                    "unit": "USD"
                }
            },
            "lifecycleStatus": "Active",
            "recurringChargePeriod": "Monthly",
            "priceType": "Recurring",
            "validFor": {
                "endDateTime": "2022-08-25T00:00:00Z",
                "startDateTime": "2022-05-23T00:00:00Z"
            },
            "version": "1.0",
            "name": "Recurring Monthly Price for Business Firewall"
        }
    ],
    "productOfferingRelationship": {
        "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2",
        "name": "Product Relationship",
        "relationshipType": "DependsOn"
    },
    "productSpecification": {
        "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2"
    },
    "bundledProductOffering": [
        {
            "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2",
            "name": "Mobile Services"
        },
        {
            "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2",
            "name": "SIM Card"
        }
    ],
    "productOfferingTerm": [
        {
            "name": "Airtel promotion",
            "description": "This product offering term is for new client at fix duration of less than a year",
            "duration": {
                "amount": 12,
                "units": "Month"
            },
            "validFor": {
                "startDateTime": "2020-09-23T00:00:00Z",
                "endDateTime": "2021-09-23T00:00:00Z"
            }
        }
    ],
    "attachment": [
        {
            "description": "This attachment gives a block diagram of the firewall.",
            "mimeType": "image/jpeg",
            "url": "https://m.media-amazon.com/images/I/41Q04ArdEuL._SL1000_.jpg"
        }
    ],
    "category": [
        {
            "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2",
            "name": "Cloud Storage"
        }
    ],
    "version": "1.0 ",
    "lifecycleStatus": "Active",
    "validFor": {
        "endDateTime": "2022-08-25T00:00:00Z",
        "startDateTime": "2022-05-23T00:00:00Z"
    },
    "isSellable": "true",
    "isBundle": "false",
    "productNumber": "Airtel_Wifi_Router",
    "name": "Airtel Wifi Router",
    "description": "Airtel Wifi Router with 1000Mbps Bandwidth"
}
```

## Output JSON

```@json
{
    "productOfferingPrice": [
        {
            "priceType": "Adjustment",
            "validFor": {
                "endDateTime": "2022-08-25T00:00:00Z",
                "startDateTime": "2022-05-23T00:00:00Z"
            },
            "name": "Recurring Monthly Price for Business Firewall"
        },
        "price": {
            "taxIncludedAmount": {
                "value": 55,
                "unit": "USD"
            }
        },
        "lifecycleStatus": "Active",
        "recurringChargePeriod": "Monthly",
        "priceType": "Recurring",
        "validFor": {
            "endDateTime": "2022-08-25T00:00:00Z",
            "startDateTime": "2022-05-23T00:00:00Z"
        },
        "version": "1.0",
        "name": "Recurring Monthly Price for Business Firewall"
    }
],
"productOfferingRelationship": {
    "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2",
    "name": "Product Relationship",
    "relationshipType": "DependsOn"
},
"productSpecification": {
    "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2"
},
"bundledProductOffering": [
    {
        "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2",
        "name": "Mobile Services"
    },
    {
        "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2",
        "name": "SIM Card"
    }
],
"productOfferingTerm": [
    {
        "name": "Airtel promotion",
        "description": "This product offering term is for new client at fix duration of less than a year",
        "duration": {
            "amount": 12,
            "units": "Month"
        },
        "validFor": {
            "startDateTime": "2020-09-23T00:00:00Z",
            "endDateTime": "2021-09-23T00:00:00Z"
        }
    }
],
"attachment": [
    {
        "description": "This attachment gives a block diagram of the firewall.",
        "mimeType": "image/jpeg",
        "url": "https://m.media-amazon.com/images/I/41Q04ArdEuL._SL1000_.jpg"
    }
],
"category": [
    {
        "id": "8ad6f687-56aa-9ccd-bbc3-5f01214018d2",
        "name": "Cloud Storage"
    }
],
"version": "1.0 ",
"lifecycleStatus": "Active",
"validFor": {
    "endDateTime": "2022-08-25T00:00:00Z",
    "startDateTime": "2022-05-23T00:00:00Z"
},
"isSellable": "true",
"isBundle": "false",
"productNumber": "Airtel_Wifi_Router",
"name": "Airtel Wifi Router",
"description": "Airtel Wifi Router with 1000Mbps Bandwidth"
}
```

## Usage

This IP calls the following Data Raptors:

- [TMFTMForumProductOfferingInput](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumProductOfferingInput.md)
- [TMFTMForumProductOfferingResult](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumProductOfferingResult.md)
