---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc6a82c82dc2fffe8c8e7db1c41d7108bb886c8b37def0d69b1832d6c2fff585
title: InsClaimItemService:update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bce7fdfaf31593ab283f16ca7e0a646b32b3bc8c2e7e3cd4e8e033d0104e488
description: Use this service to update a claim line item to a specified claim item object.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:update

Use this service to update a claim line item to a specified claim item object.

This service can update either a Loss type claim line item or an Expense type claim line item, depending on which options to get inputs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If the service receives inputs for both Loss and Expense type claim line items, it updates the claim line item as a Loss.

Class: `InsClaimItemService`

Method: `update`

## How It Works

The service uses object interface field names as default input and output for common fields in both Vlocity (`ClaimLineItem__c`) and Salesforce FSC (`ClaimCoveragePaymentDetail`) data models.

1. Takes the `claimId` and the `claimItemId` and gets the claim line item record, claim record, the associated policy record, and attribute values for both the claim and the policy.
2. If `type` = Loss, calls the [InsPolicyTermsService: process](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservice__process.htm&release=264.0.0&type=5 "This service retrieves policy terms and calls the policy term's corresponding Attribute Class to process details. For the custom classes, the default method name for the attribute class is - process<Attribute>.") service.
    
    This service calculates all insured obligation amounts (copay/coinsurance, deductible, and out-of-pocket max.)
    
    If `type` = Expense, skip to step 3.
3. Updates the claim line item.
    
    If `type` = Expense, it is the last step the service takes.
4. Deletes old child Line Adjustments, if any.
5. Converts the list of insured obligation amounts returned in step 2 into child records of the claim line item as Line Adjustments record type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Out-of-pocket max isn’t saved as a line adjustment.
6. Saves the new Line Adjustments.
7. Saves the insured obligation amounts and out of pocket max as new AssetTermTrackingEntry records.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343879e183">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343879e189">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e183 ">
              <p style="margin-bottom:0;">
                <code>claimId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e189 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim the service updates a line item for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e183 ">
              <p style="margin-bottom:0;" id="insurance_insclaimitemservice__update__uuid-693b683d-994c-e4ef-d891-28fcf0d1c897_para-idm73164474142540"><a name="insurance_insclaimitemservice__update__uuid-693b683d-994c-e4ef-d891-28fcf0d1c897_para-idm73164474142540"><!-- --></a>
                <code>claimCoverageId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e189 ">
              <p id="insurance_insclaimitemservice__update__uuid-693b683d-994c-e4ef-d891-28fcf0d1c897_para-idm73164476211968"><a name="insurance_insclaimitemservice__update__uuid-693b683d-994c-e4ef-d891-28fcf0d1c897_para-idm73164476211968"><!-- --></a>Required.</p>
              <p style="margin-bottom:0;" id="insurance_insclaimitemservice__update__uuid-693b683d-994c-e4ef-d891-28fcf0d1c897_para-idm73164476295534"><a name="insurance_insclaimitemservice__update__uuid-693b683d-994c-e4ef-d891-28fcf0d1c897_para-idm73164476295534"><!-- --></a>The Id of
                the coverage the service uses to create this claim line item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e183 ">
              <p style="margin-bottom:0;">
                <code>claimItemId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e189 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim line item the service updates.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e183 ">
              <p style="margin-bottom:0;">
                <code>type</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e189 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Valid values for this field are <code>Loss</code> or
                <code>Expense</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e183 ">
              <p style="margin-bottom:0;">
                <code>additionalInput</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e189 ">
              <p>Required.</p>
              <p>JSON of possible additional input to be updated in the Claim Line Item record. It
                must have the following inputs:</p>
              <ul>
                <li>
                  <p>ClaimLineItem.claimAmount</p>
                </li>

                <li>
                  <p>ClaimLineItem.recipientID</p>
                </li>

              </ul>
              <p>Uses interface field names in the input and output for common fields in Vlocity
                <code>ClaimLineItem__c</code> and Salesforce FSC
                <code>ClaimCoveragePaymentDetail</code> data models. See the next table for
                more fields.
              </p>
              <p>Any Vlocity or customer-created custom field you enter for the value of this
                option must follow this format, including the fully qualified field API name:</p>
              <p>{</p>
              <p>
                <code>"ClaimLineItem.&lt;fully qualified name / field API name&gt;": "some
                    random value", </code>
              </p>
              <p>
                <code>"ClaimLineItem.Customer_Custom_Field__c" : "some other random value" //
                    customer added field </code>
              </p>
              <p>}</p>
              <p>Attributes prefixed with&nbsp;ClaimLineItem that have with claim line item's API are
                saved to the claim line item that is updated.</p>
              <p>This JSON can also include values that calculate the claim line item's coverage
                amount, if the claim line item is a Loss.</p>
              <p style="margin-bottom:0;">If a coverage amount or an adjusted amount or a claim amount are passed in this
                JSON, this service will return these amounts. It will not recalculate them.</p>
            </td>

          </tr>
        </tbody>
      </table>

If the user interface field name isn't listed in the this table, use the fully qualified name of the field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343879e382">
              <p style="margin-bottom:0;">User Interface Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343879e388">
              <p style="margin-bottom:0;">Common Fields in Vlocity <code>ClaimLineItem__c</code> and Salesforce FSC
                <code>ClaimCoveragePaymentDetail</code> Data Models
              </p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.name</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Name
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.Name</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.claimAmount</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.ClaimAmount__c&nbsp;</code>
                and&nbsp;<code>ClaimCoveragePaymentDetail.ClaimedAmount</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.description</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Description__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.Description</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.recipientId</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.PayeeAcccountId__c</code>,
                <code>ClaimLineItem__c.PayeeContactId__c</code>,&nbsp;<code>ClaimLineItem.PayeeAccountId__c__c,
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.ClaimParticipantRecipientId</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.benefitType</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.BenefitType__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.BenefitName</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.reserveAmount</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.ReserveAmount__c&nbsp;</code>
                and&nbsp;<code>ClaimCoveragePaymentDetail.ClaimCoverageReserveDetailId.ReserveAmount</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.status</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Status__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.Status</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.type</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Type__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.Type</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.unitCount</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Quantity__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.LimitUnitCount</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.uom</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimCoveragePaymentDetail.LimitUnitOfMeasure</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e382 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.currencyIsoCode</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d343879e388 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.CurrencyIsoCode</code> and
                <code>ClaimCoveragePaymentDetail.CurrencyIsoCode</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service can take an optional `additionalInput` JSON that will add additional data to the claim line item.

Here's the format of the input JSON:

```
{ 
	"claimId: <Id>,
	"claimCoverageId: <Id>,
	"type": "Loss",
	"additionalInput": {
		"ClaimLineItem." + <fully qualified fieldname>: <values>, 
		"ClaimLineItem.claimAmount": <decimal> // example
		"ClaimLineItem.recipientId": <id> // example
		...	
		// other claim line item fields that need to be saved.
	}
}
```

Here's a sample input JSON:

```
{ 
	"claimId": "01t000000000000001",
	"claimCoverageId": "01t000000000000002",
	"claimItemId": "01t000000000000004",
	"type": "Loss",
	"additionalInput": {
		"ClaimLineItem.claimAmount": 500
		"ClaimLineItem.description": "line item description"
		"ClaimLineItem.recipientId": "01t000000000000003",
        "ClaimLineItem.vlocity_ins__ProcedureCodeId__c": "01t000000000000004"
	}
}
```

## Output JSON

Here's the format of the output JSON:

```
{  
   	"adjustedAmount": <decimal>,
	"claimItemId": <id>, // if add/update,
	"claimItem" : {
		"adjustedAmount" : <decimal>,
		"description" : <string>,
		...
	}
	"childClaimItems": [
		{
			"adjustedAmount" : <decimal>,
			"adjustmentReason" : <string>
		}
	]
}
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The `childClaimItems` node is applicable only when `type` = Loss.

Here's a sample output JSON:

```
{  
   	"adjustedAmount": 200,
	"claimItemId": "01t000000000000004", // if add/update,
	"claimItem" : {
		"adjustedAmount" : 200,
		"description" : <string>
	},
	"childClaimItems": [
		{
			"adjustedAmount" : 200,
			"adjustmentReason" : "Deductible"
		},
		
		{
			"adjustedAmount" : 100,
			"adjustmentReason" : "Coinsurance"
		}
	]
}
```