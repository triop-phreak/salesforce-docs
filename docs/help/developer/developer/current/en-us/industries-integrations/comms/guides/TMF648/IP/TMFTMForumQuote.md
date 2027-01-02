---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b210746007898fe37ebe505188f08db7f9ffe1b443c8dc2c5c06ebcaa9039391
title: TMFTMForumQuote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF648/IP/TMFTMForumQuote.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumQuote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 326cff3dd94ba4fe12213fb274dc787a1e2152ccdba0874299f5d5aab35b3a96
products:
  - Communications
---
# TMFTMForumQuote

This IP contains the GET implementation for TMF648 Quote Management.

## Input JSON

```@json
{
  "id": "00001204"
}
```

## Output JSON

```@json
{
    "category": "Existing Customer - Upgrade",
    "description": "TMF648 Quote",
    "id": "00001204",
    "quoteDate": "2023-09-13T03:46:02.000+0000",
    "state": "Draft",
    "agreement": [
      {
        "id": "00000945",
        "href": "/services/apexrest/vlocity_cmt/tmforum/quotemanagement/v57.0/Contract/00000945"
      }
    ],
    "billingAccount": [
      {
        "id": "CD123",
        "name": "Acme",
        "href": "/services/apexrest/vlocity_cmt/tmforum/quotemanagement/v57.0/Account/CD123"
      }
    ],
    "href": "/services/apexrest/vlocity_cmt/tmforum/quotemanagement/v57.0/quote/00001204",
    "version": "V1",
    "relatedParty": [
      {
        "@referredType": "Account",
        "href": "/services/apexrest/vlocity_cmt/tmforum/quotemanagement/v57.0/Account/1234",
        "id": "1234",
        "name": "Common Org Account",
        "role": "Account"
      },
      {
        "@referredType": "Contact",
        "href": "/services/apexrest/vlocity_cmt/tmforum/quotemanagement/v57.0/Contact/003Do00000PSgbhIAD",
        "id": "003Do00000PSgbhIAD",
        "name": "common",
        "role": "Contact"
      }
    ],
    "quoteTotalPrice": [
      {
        "priceType": "Recurring",
        "price": {
          "taxIncludedAmount": {
            "unit": "$",
            "value": 1
          }
        }
      },
      {
        "priceType": "One-time",
        "price": {
          "taxIncludedAmount": {
            "unit": "$",
            "value": 0
          }
        }
      }
    ],
    "quoteItem": [
      {
        "action": "Add",
        "href": "/services/apexrest/vlocity_cmt/tmforum/quotemanagement/v57.0/QuoteLineItem/00000653",
        "id": "00000653",
        "quantity": 1,
        "relatedParty": [
          {
            "@referredType": "Account",
            "href": "/services/apexrest/vlocity_cmt/tmforum/quotemanagement/v57.0/Account/001Do00000MfpkgIAB",
            "id": "001Do00000MfpkgIAB",
            "name": "Common Org Account",
            "role": "Service Account"
          }
        ],
        "quoteItemPrice": [
          {
            "priceType": "Recurring",
            "price": {
              "taxIncludedAmount": {
                "unit": "$",
                "value": 10
              }
            }
          },
          {
            "priceType": "One-time",
            "price": {
              "taxIncludedAmount": {
                "unit": "$",
                "value": 20
              }
            }
          }
        ],
        "productOffering": [
          {
            "@type": "Product2",
            "href": "/services/apexrest/vlocity_cmt/tmforum/quotemanagement/v57.0/Product2/198fbc33-9cf4-ac60-e44d-f1682c741179",
            "id": "198fbc33-9cf4-ac60-e44d-f1682c741179",
            "name": "TMF648 Product"
          }
        ]
      }
    ],
    "contactMedium": [
      {
        "mediumType": "Email",
        "characteristic": {
          "contactType": "Email",
          "emailAddress": "abc@salesforce.com"
        }
      },
      {
        "mediumType": "Phone",
        "characteristic": {
          "contactType": "Phone",
          "phoneNumber": "(990) 099-7788"
        }
      },
      {
        "mediumType": "Fax",
        "characteristic": {
          "contactType": "Fax",
          "faxNumber": "abc"
        }
      }
    ]
  }

```

## Called By

This IP calls the [TMFOpenAPIQuoteService.getAssets](https://developer.salesforce.com/docs/industries/communications/apex/TMFOpenAPIQuoteService.md) Apex method and the following Data Raptors:

- [TMFTMForumTransformQuoteRequest](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumTransformQuoteRequest.md)
- [TMFTMForumTransformQuoteResponse](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumTransformQuoteResponse.md)
