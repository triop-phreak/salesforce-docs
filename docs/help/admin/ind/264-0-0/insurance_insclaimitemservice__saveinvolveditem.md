---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ebe49f0e06604911cd8672f3734ec881d6da0bdb92b98b997bcc4298018fc8e
title: InsClaimItemService:saveInvolvedItem
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__saveinvolveditem.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__saveinvolveditem.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 077510784edd48accdec43f714cd890ab48b445211a34296518080328160d2d3
description: Use this service to update the total reserve amount of an involved property or involved injury record.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:saveInvolvedItem

Use this service to update the total reserve amount of an involved property or involved injury record.

Class: `InsClaimItemService`

Method: `saveInvolvedItem`

## How It Works

1. Takes the `claimantId` and finds the record of the involved injury or involved property.
2. if the total reserve amount is less than the allocated reserve amount, sets the total reserve amount to equal the allocated reserve amount.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342424e81">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342424e87">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d342424e81 ">
              <p style="margin-bottom:0;">
                <code>claimantId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342424e87 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the involved injury or involved
                property for which this service will update the total reserve
                amount.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d342424e81 ">
              <p style="margin-bottom:0;">
                <code>totalReserveAmount</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342424e87 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The total reserve amount that the service will
                compare to the allocated reserve amount.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service does not return an output JSON.