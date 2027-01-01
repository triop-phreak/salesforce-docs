---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb5e12567c37122e06d8fa6dc428d8da21ec8f74f49de6342b2bd3b0d4affcc7
title: InsClaimItemService:delete
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6da9cd8c2fb0609bf05b73e117d7cd219d2f0725f3deff8118576bb64462de11
description: Use this service to delete a claim line item from a claim object.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:delete

Use this service to delete a claim line item from a claim object.

Works for both Loss and Expense type claim line items.

Class: `InsClaimItemService`

Method: `delete`

## How It Works

1. Takes the `claimItemId` and finds the record of the claim line item.
2. Deletes the specified claim line item from the claim object.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d270290e87">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d270290e93">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d270290e87 ">
              <p style="margin-bottom:0;">
                <code>claimItemId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270290e93 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim line item this service
                will delete.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service does not return an output JSON.