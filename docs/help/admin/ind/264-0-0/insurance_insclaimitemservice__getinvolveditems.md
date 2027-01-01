---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f45175b9e2fae48b87a715ec1c601619529fe97c212764ef9b6b7fa80fd9475b
title: InsClaimItemService:getInvolvedItems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__getinvolveditems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getinvolveditems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72b1c77ba9878b0a3617a0dff4a42a4c93d45273c7cc86b9602afb60bf75936c
description: Use this service to get a list of involved items (property) and/or involved people (parties) for a specific claim.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:getInvolvedItems

Use this service to get a list of involved items (property) and/or involved people (parties) for a specific claim.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The involved items and involved people this service returns are also called claimants.

Class: `InsClaimItemService`

Method: `getInvolvedItems`

## How It Works

1. Takes the `claimId` and gets the claim record.
2. Returns a list of claimants, including both involved property and involved people, associated with the claim.
3. If `includeCoverages` is set to `true`, the service includes a list of all coverages associated with each claimant.
    
    For third-party claimants (property or people who are not covered by the in-force insurance policy), the service returns coverages that are associated with the peril product.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101411e105">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101411e111">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d101411e105 ">
              <p style="margin-bottom:0;">
                <code>claimId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101411e111 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim this service will get
                insured items for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d101411e105 ">
              <p style="margin-bottom:0;">
                <code>includeCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101411e111 ">
              <p>Optional.</p>
              <p><code>True</code> or
                <code>false</code>.
              </p>
              <p>If set to <code>true</code>, includes
                coverages for each involved injury and involved property in the list this
                service returns.</p>
              <p style="margin-bottom:0;">If set to <code>false</code>, the output JSON
                does not include the list of <code>options</code> attributes.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service returns a JSON-formatted list of claimants (insured items and insured people).

```
claimants = [
    { 
        "Id": "01t000000000000000", 
        "Name": "Bodily Injury", 
        "Description": "",
        "options": [
            { ... },
            { ... },
            { ... }
        ]
    }, 
    { ... }
];
```

## Examples

The service is typically used in claims flows to get a list of claimants (involved items and involved people).