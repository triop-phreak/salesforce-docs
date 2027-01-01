---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e473245d13bf4063b4bb60f7160f9325dee724b0e3caf387320160239c960c69
title: InsFormularyService:getListOfCoveredDrugs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insformularyservice__getlistofcovereddrugs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getlistofcovereddrugs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2276fcc87c3d72d2a321136453f2f6713153d313b80df8ff9974c6cc6e36dddf
description: Use this service to get a list of brand name or generic drugs in a formulary that are part of a health plan.
products:
  - Insurance
release: "264"
---
# InsFormularyService:getListOfCoveredDrugs

Use this service to get a list of brand name or generic drugs in a formulary that are part of a health plan.

Class: `InsFormularyService`

Method: `getListOfCoveredDrugs`

## How It Works

1. Goes to `FormularyDrug__c` to get list of drugs covered under health plan.
2. Uses `TradeName__c` and `GenericName__c` for brand name and generic drugs, respectively.
3. Output `coveredDrugs` provides list of formulary drugs and corresponding details, including tier and drug details (quantity, refill limit, etc.).

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121170e96">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121170e102">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d121170e96 ">
              <p style="margin-bottom:0;">
                <code>searchText</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121170e102 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Search for drugs in formulary by
                <code>TradeName</code>, <code>Generic Name</code>, or <code>Drug
                            Classification</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d121170e96 ">
              <p style="margin-bottom:0;">
                <code>searchBy</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121170e102 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Name or <code>DrugClassification</code>.
                Defaults to Name, which enables <code>searchText</code> to search for the
                <code>TradeName</code> or <code>GenericName</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d121170e96 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121170e102 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Date that drugs and formulary drugs are still
                in effect.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service returns an array of covered drugs and attributes (refill limit, quantity per refill, etc.), drug providers, and drug plan tiers (i.e., copay).

```
{
	coveredDrugs: [{
		"Id": "",
		"Name": "Sample Formulary - 0023-6142",
		"FillLimitForm__c": "12 Hrs Patch",
		"HasPriorAuthorization__c": true / false,
		"HasStepTherapy__c": true / false,
		"LimitFrequency__c": "Plan Year",
		"MaxFillAllowed__c": 1,
		"QuantityPerRefill__c": 10,
		"DrugId__c": "a4b1I0000004UDaQAM",
		"DrugId__r": {
			"Id": "a4b1I0000004UDaQAM",
			"Name": "Some Drug Number",
			"TradeName__c": "RAPAFLO",
			"GenericName__c": "silodosin"
		},
		"FormularyId__c": "a4X1I000001CagBUAS",
		"FormularyId__r": {
			"Id": "a4X1I000001CagBUAS",
			"Name": "Australian Pharmaceutical Formulary",
			"LineOfBusiness__c": "Group Dental",
			"ApprovedDate__c": "2018-08-08"
		},
		"FormularyTierId__c": "a4W1I0000006q2cUAA",
		"FormularyTierId__r": {
			"Id": "a4W1I0000006q2cUAA",
			"Name": "Tier 1",
			"CoPayPercent__c": 1.2345
		}
	}, {
		...
	}]
}
```