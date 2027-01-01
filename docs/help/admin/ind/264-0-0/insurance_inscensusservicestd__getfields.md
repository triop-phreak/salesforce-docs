---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e17de58e6143d1e9fdb10226fad10d4f0732e1f9c3ebdccb8786e2486babb840
title: InsCensusServiceStd:getFields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__getfields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getfields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d100d9f05fa8c5d7b040bb4d703fdd378c3720c9c9919506a6ef9279aa29149
description: Use this service to retrieve field definitions and field API names for group census members and group census member plans.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:getFields

Use this service to retrieve field definitions and field API names for group census members and group census member plans.

Class: `​InsCensusServiceStd​​`

Method: `getFields`

## How It Works

1. The service retrieves the list of ​​`GroupCensusMember`​​ fields that are part of the fieldset passed in the input parameter `fieldsetName`.
2. If ​`withPlans`​​ parameter is true, the service also retrieves the list of ​`GroupCensusMemberPlan​​` fields.
3. The list of field definitions (field data types, field labels, field API names, and field .csv headers) is combined to form the ​​`headers`​​.
    
    - If `​​GroupClassId`​​ is included in the retrieved list of fields, the service adds a node under the headers - ​`GroupClassId.Name​`.
4. The list of field API names is combined to form the ​​JSON node.
    
    - If ​​`GroupClassId`​ is included in the retrieved list of fields, the service adds a node under the fields - ​`GroupClassId.Name`​​.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28191e128">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28191e134">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e128 ">
              <p style="margin-bottom:0;">
                <code>fieldsetName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e134 ">
              <p>Retrieves ​<code>GroupCensusMember​​</code> fields that are part of the specified field set.</p>
              <p>If the input doesn't match with existing field set, the service returns an error - "The specified field set name &lt;fieldsetName&gt; doesn't exist."</p>
              <p style="margin-bottom:0;">If the user doesn't specify a value, the service uses the default field set - <code>StandardFieldset</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e128 ">
              <p style="margin-bottom:0;">
                <code>planFieldsetName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e134 ">
              <p>Retrieves ​<code>GroupCensusMemberPlan</code>​​ fields that are part of the field set for any valid values. </p>
              <p>If the input doesn't match with existing field set, the service returns an error - "The specified field set name &lt;planFieldsetName&gt; doesn't exist." </p>
              <p style="margin-bottom:0;">If the user doesn't specify a value, the service returns all <code>GroupCensusMemberPlan</code> fields. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e128 ">
              <p style="margin-bottom:0;">
                <code>withPlans</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e134 ">
              <p>Boolean</p>
              <p>If <code>true</code>, the service includes fields from <code>GroupCensusMemberPlan</code>.</p>
              <p style="margin-bottom:0;">The default value is <code>false</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{
    "fieldsetName": "memberFields",
    "withPlans": true,
    "planFieldsetName": "planFields"
}
```

## Output JSON

The service returns a list of all the field API names that are part of the field set `myFieldsetName` in `GroupCensusMember` object. If `withPlans` parameter is true, the output also includes field API names that are part of the field set `myPlanFieldsetName` in `GroupCensusMemberPlan` object.

Headers consist of a list of field API names, field labels, field data type, and field CSV header for all the fields retrieved by the service.

The service returns an output JSON formatted as per this example:

```json
{
  "fields": [
    "vlocityins__AttributeSelectedValues__c",
    "AccountId",
    "Gender",
    "ContractGroupPlanId",
  ],
  "headers": [
    {
      "fieldId": "",
      "type": "StringPlusClob",
      "label": "Attribute Selected Values",
      "name": "vlocityins__AttributeSelectedValues__c"
    },
    {
      "fieldId": "",
      "type": "EntityId",
      "label": "Account ID",
      "name": "AccountId"
    },
    {
      "fieldId": "",
      "type": "DynamicEnum",
      "label": "Gender",
	  "name": "Gender"
      "options": [
        {
          "label": "Male",
          "name": "Male"
        },
        {
          "label": "Female",
          "name": "Female"
        }
      ],
    },
    {
      "fieldId": "",
      "type": "EntityId",
      "label": "Contract Group Plan ID",
      "name": "ContractGroupPlanId",
   	  "options":[ 
           { 
              "value":"a2N4P000006ygEiUAI",
              "type":"Medical",
              "name":"rootProd",
			  "childProducts": [
				{
					"value": "0rgDC000000000RYAQ",
					"IsOptional": false,
					"name": "MandatoryCoverage"
				},
			 	{
					"value": "0rgDC000000000RYBQ",
					"IsOptional": true,
					"name": "OptionalCoverage"
				}
			  ]
           },
           { 
              "value":"a2N4P000006ygEjUAI",
              "type":"Dental",
              "name":"rootProd2",
			  "childProducts": [
				{
					"value": "0rgDC000000000RYCQ",
					"IsOptional": false,
					"name": "MandatoryCoverage"
				},
			 	{
					"value": "0rgDC000000000RYDQ",
					"IsOptional": true,
					"name": "OptionalCoverage"
				}
			  ]
           }
      ]
    }
  ]
} 
```