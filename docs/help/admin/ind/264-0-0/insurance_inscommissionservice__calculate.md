---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5a2fdae2f922b133cd9ceee0fa5f6ac4956d49e2430b57e66a6e71c912c61da
title: InsCommissionService:calculate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscommissionservice__calculate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscommissionservice__calculate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13dbc2d08e7d97569c98c20abc821250ffeb43ddfe7df808e29e270da8051c99
description: Use this service to calculate the commission for a producer.
products:
  - Insurance
release: "264"
---
# InsCommissionService:calculate

Use this service to calculate the commission for a producer.

Class: `InsCommissionService`

Method: `calculate`

## Description

This service uses details about the producer, the insurance product, and the commissionable event to calculate a commission for a producer.

## How It Works

To calculate a commission, this service:

1. Accepts `productionCode`, `producerId`, `productId`, `commissionableEvent`, `context`, and `effectiveDate` inputs to find the appropriate `CommissionSchedule` to use for the calculation.
2. Calculates the commission based on the Commission Schedule.
3. Evaluates the commission to determine whether it's a chargeback (a returned commission amount).
    
    - If the commissionable amount is negative, the service treats the commission as a chargeback.
    - If the commission isn't a chargeback, the service compares the calculated commission amount to minimum and maximum commission amounts. If the calculated amount it too low or too high, the service returns the minimum or maximum amount instead of the calculated amount.
4. Returns the commission amount, the ID of the commission schedule used to calculate it, and the minimum and maximum amounts that apply to this commission.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180452e137">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180452e143">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e137 ">
              <p style="margin-bottom:0;">
                <code>productionCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e143 ">
              <p>Optional. </p>
              <p style="margin-bottom:0;">The production code name, not the ID, for the
                processing producer. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e137 ">
              <p style="margin-bottom:0;">
                <code>producerId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e143 ">
              <p>Optional. </p>
              <p style="margin-bottom:0;">The ID of the processing
                producer.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e137 ">
              <p style="margin-bottom:0;">
                <code>productId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e143 ">
              <p>Required. </p>
              <p style="margin-bottom:0;">The ID of the product for which the
                commission is paid.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e137 ">
              <p style="margin-bottom:0;">
                <code>commissionableEvent</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e143 ">
              <p id="insurance_inscommissionservice__calculate__uuid-f82487d0-6436-a489-59bd-3d05c8bf4149_para-idm3303244157911280"><a name="insurance_inscommissionservice__calculate__uuid-f82487d0-6436-a489-59bd-3d05c8bf4149_para-idm3303244157911280"><!-- --></a>Optional. </p>
              <p style="margin-bottom:0;">The event or transaction that triggers a
                commission calculation (for example, Quote, Sold Policy, or
                Changed/Endorsed). </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e137 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e143 ">
              <p>Optional. </p>
              <p style="margin-bottom:0;">The effective date of the commission payment.
                If null, the service uses today's date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e137 ">
              <p style="margin-bottom:0;">
                <code>context</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e143 ">
              <p>Required.</p>
              <p>Field name and value pairs for the record on
                which commission is calculated. You must: </p>
              <ul>
                <li>
                  <p>Include a namespace in the API name if one exists. </p>
                </li>

                <li>
                  <p>Include <code>objectId</code>, that is, the ID of the record for
                    which the commission is calculated. </p>
                </li>

              </ul>
              <p>Format without lookup field: </p>
              <p>
                <code>{
                            objectAPI.fieldAPI : fieldValue }</code>
              </p>
              <p>Format with lookup
                field: </p>
              <p>
                <code>{ objectAPI.relationshipAPI.fieldAPI :
                            fieldValue }</code>
              </p>
              <p style="margin-bottom:0;">You can specify up to two levels of
                fields if you format the input with a lookup field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e137 ">
              <p style="margin-bottom:0;">
                <code>commissionableAmount</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d180452e143 ">
              <p id="insurance_inscommissionservice__calculate__uuid-f82487d0-6436-a489-59bd-3d05c8bf4149_para-idm3303244157931462"><a name="insurance_inscommissionservice__calculate__uuid-f82487d0-6436-a489-59bd-3d05c8bf4149_para-idm3303244157931462"><!-- --></a>Optional. </p>
              <p style="margin-bottom:0;">The amount on which the commission calculation is
                based.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's how to format input JSON.

```json
{
   "productionCode": ProductionCode.Name,
   "producerId": Producer.Id,
   "product2Id": Product2.Id,
   "commissionableEvent": event type,
   "commissionableAmount": amount of the transaction,
   "context": {
      "objectId": ID of applicable object used,
	  "objectAPI.fieldAPI" : value
   }
}
```

This sample calculates a commission for an endorsement.

```json
{
   "productionCode":AX001,
   "producerId":ay001jh002,
   "product2Id":az011jh022,
   "commissionableEvent":"Endorsement",
   "commissionableAmount":500,
   "context":{
      "Quote.vlocity_ins__TotalPremiumforTerm__c":100,
      "QuoteLineItem.vlocity_ins__GroupClassId__r.vlocity_ins__ClassCode__c":"Managers",
      "QuoteLineItem.vlocity_ins__FeeAmount__c":5,
      "objectId":ax003jh001
   }
}
```

## Output JSON

Here's the format of output JSON.

```
{
   "commissionAmount": amount,
   "commissionScheduleId": ID of the commission schedule used,
   "minCommissionAmount": CommissionScheduleAssignment.MinCommissionAmount,
   "maxCommissionAmount": CommissionScheduleAssignment.MaxCommissionAmount
}
```

Here's sample output that shows the calculated amount ($167) is within the range defined by minimum and maximum values ($100-$500).

```
{
   "commissionAmount":167,
   "commissionScheduleId":"ab001od002",
   "minCommissionAmount":100,
   "maxCommissionAmount":500
}
```