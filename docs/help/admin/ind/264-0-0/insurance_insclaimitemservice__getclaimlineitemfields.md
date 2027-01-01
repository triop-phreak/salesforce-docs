---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf9b4d717b899c4b646a0e6458da3690af7144e731517fe45958b5f5c9932d61
title: "InsClaimItemService: getClaimLineItemFields"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__getclaimlineitemfields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getclaimlineitemfields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a970a8437a7195e5b0efb4aa5aede46121512825c20c36ac64bfae07d86c569
description: Use this service to retrieve the list of fields of a field set (and optionally the field's values). This field set is specific for a particular CoverageSpec.
products:
  - Insurance
release: "264"
---
# InsClaimItemService: getClaimLineItemFields

Use this service to retrieve the list of fields of a field set (and optionally the field's values). This field set is specific for a particular CoverageSpec.

Class: `InsClaimItemService`

Method: `getClaimLineItemFields`

To define a custom field set:

1. Create a field set in the Object Manager page for ClaimCoveragePaymentDetail / ClaimLineItem\_\_c.
2. Create a record in Setup → Custom Settings → Insurance Configuration Setup → Manage.
    
    - Name = ClaimCoverage + : + <CovSpec's Product Code>. For example: ClaimCoverage:autoBIPD
    - Setup Value = ClaimLineItem\_\_c / ClaimCoveragePaymentDetail fully-qualified (including namespace if any) fieldSet name.

## How It Works

1. From the Claim Coverage Id, retrieve the PolicyCoverage's CovSpec ProductCode.
2. Get the fieldSet name from the Custom Settings.
3. Gets the details of each field including isRequired, dataType, label, and fieldName. Field names common between the ClaimCoveragePaymentDetail and ClaimLineItem\_\_c now use object interface fields. If not, it takes the ApiName of the field.
4. For dataType=Picklist, the picklist options are included as "options."
5. For benefit type, the service retrieves all the PowerAttributes' Benefit Type based on the claimId, and then lists them down as picklist options.
6. On edit of the Loss item (claimItemId is passed in the option), the corresponding value of that field for the record is included in the output.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278499e139">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278499e145">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d278499e139 ">
              <p style="margin-bottom:0;">
                <code>claimId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d278499e145 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim for which the service gets
                the claim line item fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d278499e139 ">
              <p style="margin-bottom:0;">
                <code>claimCoverageId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d278499e145 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim coverage.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d278499e139 ">
              <p style="margin-bottom:0;">
                <code>claimItemId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d278499e145 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The Id of the claim item. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of the input JSON:

```
{ 
	"claimId": <Id>,
	"claimCoverageId": <Id>,
	"claimItemId": <Id>
}
```

Here's the sample of the input JSON:

```
{ 
	"claimId": '01t000000000000001',
	"claimCoverageId": '01t000000000000002',
	"claimItemId": '01t000000000000003'
}
```

## Output JSON

Here's the format of the output JSON:

```
{  
   	"isDefault": <boolean>,
	"fieldNameList": [<String>, <String>, ..,],
	"fieldList": [<JSON>, <JSON>, ...]
}
```

Here's the sample of the output JSON:

```
{
  "isDefault": false,
  "fieldList": [
    {
      "options": [
        {
          "Name": "Hospital Confinement",
          "Id": "Hospital Confinement"
        },
        {
          "Name": "Transportation",
          "Id": "Transportation"
        }
      ],
      "isNillable": true,
      "isUpdateable": true,
      "isCreatable": true,
      "isRequired": false,
      "dataType": "PICKLIST",
      "label": "Benefit Name",
      "fieldName": "benefitType"
    },
    {
      "isNillable": true,
      "isUpdateable": true,
      "isCreatable": true,
      "isRequired": false,
      "dataType": "INTEGER",
      "label": "Limit Unit Count",
      "fieldName": "unitCount"
    },
    {
      "options": [
        {
          "Id": "New",
          "Name": "New"
        },
        {
          "Id": "Open",
          "Name": "Open"
        },
        {
          "Id": "Pending Authority",
          "Name": "Pending Authority"
        },
        {
          "Id": "Authority Approved",
          "Name": "Authority Approved"
        },
        {
          "Id": "Authority Denied",
          "Name": "Authority Denied"
        },
        {
          "Id": "Payment Pending",
          "Name": "Payment Pending"
        },
        {
          "Id": "Paid",
          "Name": "Paid"
        },
        {
          "Id": "Closed W/O Pay",
          "Name": "Closed W/O Pay"
        },
        {
          "Id": "Cancelled",
          "Name": "Cancelled"
        },
        {
          "Id": "Stopped",
          "Name": "Stopped"
        }
      ],
      "isNillable": true,
      "isUpdateable": true,
      "isCreatable": true,
      "isRequired": false,
      "dataType": "PICKLIST",
      "label": "Status",
      "fieldName": "status"
    },
    {
      "options": [
        {
          "Id": "Loss",
          "Name": "Loss"
        },
        {
          "Id": "Expense",
          "Name": "Expense"
        }
      ],
      "isNillable": true,
      "isUpdateable": true,
      "isCreatable": true,
      "isRequired": false,
      "dataType": "PICKLIST",
      "label": "Type",
      "fieldName": "type"
    }
  ],
  "fieldNameList": [
    "benefitType",
    "unitCount",
    "status",
    "type"
  ]
}
```