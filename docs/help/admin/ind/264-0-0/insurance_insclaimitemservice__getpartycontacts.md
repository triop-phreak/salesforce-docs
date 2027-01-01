---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd0cb936382ba2d707a4c8f2db32e73ee42640f3333abcbf3eac08210e7d1985
title: InsClaimItemService:getPartyContacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__getpartycontacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getpartycontacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebb36d257dff06ea533f29e4f8a753bfa62501cb4477b719ac8cc8a6b6c0b18f
description: Use this service to get a list of all the contact information for all involved parties in a specified claim.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:getPartyContacts

Use this service to get a list of all the contact information for all involved parties in a specified claim.

Class: `InsClaimItemService`

Method: `getPartyContacts`

## How It Works

1. Takes the `claimId` and gets the claim record.
2. Returns a list of all the contact info for all involved parties in this claim.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389683e81">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389683e87">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d389683e81 ">
              <p style="margin-bottom:0;">
                <code>claimId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d389683e87 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim for which this service
                will get contact information for involved parties.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service returns a JSON formatted list of contact information for all the involved parties for the specified claim.

```
"partyContacts": [
    {
      "Address": {
        "city": "San Francisco",
        "country": USA,
        "geocodeAccuracy": null,
        "latitude": null,
        "longitude": null,
        "postalCode": "94103",
        "state": "CA",
        "street": "50 Fremont"
      },
      "Phone": "555 123 4567",
      "Email": marysue@mailinator.com,
      "Name": "Mary Sue Smith",
      "RelationshipType": "Payee",
      "Id": "a461U00000064BEQAY"
    },
    {
      "Address": null,
      "Phone": 555 765 1212,
      "Email": john.doe@mailinator.com,
      "Name": "John Doe",
      "RelationshipType": "Witness",
      "Id": "a461U00000065RWQAY"
    },
    {
      "Address": {
        "city": "Mountain View",
        "country": USA,
        "geocodeAccuracy": null,
        "latitude": null,
        "longitude": null,
        "postalCode": 94043,
        "state": "CA",
        "street": 1000 Castro St
      },
      "Phone": "123 456 7890",
      "Email": "joansmith42@mailinator.com",
      "Name": "Joan Smith",
      "RelationshipType": "Payee",
      "Id": "a461U0000005xS0QAI"
    }
  ],    
```