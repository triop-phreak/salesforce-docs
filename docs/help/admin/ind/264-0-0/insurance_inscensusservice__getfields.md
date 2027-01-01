---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 887abdc88403b0da28af449bc79a3b16c2360e1bda5f7891df45eecf33d2962c
title: InsCensusService:getFields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__getfields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getfields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15d434c240b1c693cbf591f62aa1fc42453a25e36541efc4077be935ef1acbcf
description: Use this service to retrieve field definitions and field API names for group census members and group census plans. Guest user access is enabled for this service.
products:
  - Insurance
release: "264"
---
# InsCensusService:getFields

Use this service to retrieve field definitions and field API names for group census members and group census plans. Guest user access is enabled for this service.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:getFields](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getfields.htm&release=264.0.0&type=5 "Use this service to retrieve field definitions and field API names for group census members and group census member plans.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsCensusService`

Method: `getFields`

## How It Works

- The service retrieves the list of `GroupCensusMember__c` fields.
- If the `withPlans` parameter is set to true, the service also retrieves the list of `GroupCensusMemberPlan__c` fields.
- The list of fields definitions are combined to form the `headers` JSON node.
    
    - If `GroupClassId` `__c` is included in the list of fields retrieved, an additional node is added under the headers - `GroupClassId__r.Name`.
- The list of field API names are combined to form the `fields` JSON node.
    
    - If `GroupClassId` `__c` is included in the list of fields retrieved, an additional node is added under the fields - `GroupClassId__r.Name`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361430e151">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361430e157">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d361430e151 ">
              <p style="margin-bottom:0;">
                <code>fieldsetName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d361430e157 ">
              <p>Retrieves <code>GroupCensusMember__c</code> fields that are part of
                the field set for any valid values.</p>
              <p>No fields returned for
                values with no field sets.</p>
              <p style="margin-bottom:0;">Default = EditableTable</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d361430e151 ">
              <p style="margin-bottom:0;">
                <code>planFieldsetName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d361430e157 ">
              <p>Retrieves <code>GroupCensusMemberPlan__c</code> fields that are part
                of the field set for any valid values.</p>
              <ul>
                <li>
                  <p>No fields returned for values with no field sets.</p>
                </li>

                <li>
                  <p>All&nbsp;<code>GroupCensusMemberPlan__c</code> fields returned if
                    fields contain no values.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d361430e151 ">
              <p style="margin-bottom:0;">
                <code>withPlans</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d361430e157 ">
              <p>Boolean</p>
              <p>If <code>true</code>, includes fields
                from&nbsp;<code>GroupCensusMemberPlan__c</code>.</p>
              <p style="margin-bottom:0;">Default =
                <code>false</code>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The service returns an output JSON formatted as per the example below:

```
{
  "fields": [
    "Name",
    "vlocity_ins__Birthdate__c",
    "vlocity_ins__FirstName__c",
    "vlocity_ins__Gender__c",
    "vlocity_ins__LastName__c",
    "vlocity_ins__RelatedCensusMemberId__c",
    "vlocity_ins__IsPrimaryMember__c",
    "vlocity_ins__IsSpouse__c",
    "vlocity_ins__MemberIdentifier__c",
    "vlocity_ins__PrimaryMemberIdentifier__c"
  ],
  "headers": [
    {
      "type": "STRING",
      "label": "Name",
      "fieldId": "",
      "name": "Name"
    },
    {
      "type": "DATE",
      "label": "Birthdate",
      "fieldId": "",
      "name": "vlocity_ins__Birthdate__c"
    },
    {
      "type": "STRING",
      "label": "First Name",
      "fieldId": "",
      "name": "vlocity_ins__FirstName__c"
    },
    {
      "options": [
        {
          "value": "Male",
          "label": "Male"
        },
        {
          "value": "Female",
          "label": "Female"
        }
      ],
      "type": "PICKLIST",
      "label": "Gender",
      "fieldId": "",
      "name": "vlocity_ins__Gender__c"
    },
    {
      "type": "STRING",
      "label": "Last Name",
      "fieldId": "",
      "name": "vlocity_ins__LastName__c"
    },
    {
      "type": "REFERENCE",
      "label": "Primary Census Member",
      "fieldId": "",
      "name": "vlocity_ins__RelatedCensusMemberId__c"
    },
    {
      "type": "BOOLEAN",
      "label": "Primary",
      "fieldId": "",
      "name": "vlocity_ins__IsPrimaryMember__c"
    },
    {
      "type": "BOOLEAN",
      "label": "Is Spouse",
      "fieldId": "",
      "name": "vlocity_ins__IsSpouse__c"
    },
    {
      "type": "STRING",
      "label": "Member Identifier",
      "fieldId": "",
      "name": "vlocity_ins__MemberIdentifier__c"
    },
    {
      "type": "STRING",
      "label": "Primary Member Identifier",
      "fieldId": "",
      "name": "vlocity_ins__PrimaryMemberIdentifier__c"
    }
  ]
}
```