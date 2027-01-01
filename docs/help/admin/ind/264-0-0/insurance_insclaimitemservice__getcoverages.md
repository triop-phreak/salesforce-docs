---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06219180385d5f77ad7c5ce1a8dbea2ffa5ba9e8ed71e8a48a8b636c83a6a2d9
title: InsClaimItemService:getCoverages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__getcoverages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getcoverages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e7c6c78f42a482326a3c0cfafbc135819c2df0651a7b3c2c12748743ee9986a
description: Use this service to get coverages that apply to a specific claim.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:getCoverages

Use this service to get coverages that apply to a specific claim.

Class: `InsClaimItemService`

Method: `getCoverages`

## How It Works

1. Takes the claimId and gets the claim record.
2. Returns a JSON containing a list of all coverages that apply to the claim.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75303e78">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75303e84">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d75303e78 ">
              <p style="margin-bottom:0;">
                <code>claimId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75303e84 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim the service the service
                finds and returns coverages for.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service returns a list of coverages for the specified claim.

```
coverages = [
    { 
        "Id": "01t000000000000000", 
        "Name": "Bodily Injury", 
        "Description": "", 
        "insuredItem": "2016 Camry Toyota", // optional
        "insuredParty": "Primary Driver Person" // optional
    }, 
    { ... }
];    
```