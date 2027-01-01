---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7d9f26e475f16867383a7ffde9a55a5550a9337000f1eccd3ed89a5af7ac608
title: InsCensusService:getQualifiedCensusMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__getqualifiedcensusmembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getqualifiedcensusmembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adae5ee8187480057a3ace8c8acf12e9798faf7a9efb8b8f08736263046aa0cc
description: Use this service to retrieve members that qualify for rating per family. Filters out dependents based on age, region, number of dependents.
products:
  - Insurance
release: "264"
---
# InsCensusService:getQualifiedCensusMembers

Use this service to retrieve members that qualify for rating per family. Filters out dependents based on age, region, number of dependents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The service can process up to 1,000 census members.

This number refers to the number of census members the service qualifies, not the number of records returned by the service.

Class: `InsCensusService`

Method: `getQualifiedCensusMembers`

## How It Works

- This service takes a `censusId` and retrieves all census members in `GroupCensusMember__c`.
- The service will retrieve the qualification criteria, based on the jurisdiction and filters inputs of the Calculation Matrix (see below).
- Each dependent is evaluated based on their age.
- All spouses are automatically qualified regardless of their age.
- All primary members are included in the result.
- All adult dependents are automatically qualified.

## Calculation Matrix

You will need to create a Calculation Matrix to look up jurisdiction (locale, such as CA for California) and product category (medical, dental, vision) inputs and match them to the child dependents info, as shown below:

![Illustrates the Calculation Matrix UI](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/calc_matrix_getqualifiedcensusmembers_800.png)

The outputs are defined as follows:

- MaxNoChild—Maximum number of dependent children to be qualified for rating;
- EldestChild—Dependents whose age is below or equal to this number are considered children;
- EldestAdultChild—Dependents whose age is greater than EldestChild and below or equal to this number are considered adults.

You must add the calculation matrix as a custom setting as follows:

1. Go to Setup > Custom Code > Custom Settings.
2. Click Manage for Insurance Configuration Setup.
3. Click New. Enter QualifiedMembersMatrix in the Name field, and enter the name of the matrix you created in the Setup Value field.
4. Click Save.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283850e195">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283850e201">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d283850e195 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283850e201 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of census with members to
                evaluate.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d283850e195 ">
              <p style="margin-bottom:0;">
                <code>orderBy</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283850e201 ">
              <p>Order by which the dependents are evaluated.</p>
              <p style="margin-bottom:0;">If not
                specified, dependents are evaluated according to their age, from eldest to
                youngest, as per the effective date of the census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d283850e195 ">
              <p style="margin-bottom:0;">
                <code>filters</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283850e201 ">
              <p>Product filters.</p>
              <p>Format:
                <code>fieldAPI:value</code>
              </p>
              <p style="margin-bottom:0;">Example:
                <code>Type__c:Medical</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d283850e195 ">
              <p style="margin-bottom:0;">
                <code>jurisdiction</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283850e201 ">
              <p style="margin-bottom:0;">U.S. state where dependent resides.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's what the structure of the input JSON looks like. Note the nodes for jurisdiction (CA for California) and a filter for a medical product.

```
{  
   "censusId":"a4D4P000000hbjSUAQ",
   "orderBy":"FirstName__c",
   "filters":"Type__c:Medical",
   "jurisdiction":"CA"
}
```

## Output JSON

Here is a sample output JSON:

```
{
  "members": [
    {
      "attributes": {
        "type": "alyssa__GroupCensusMember__c",
        "url": "/services/data/v46.0/sobjects/alyssa__GroupCensusMember__c/a4C4P000000euW2UAI"
      },
      "Id": "a4C4P000000euW2UAI",
      "IsDeleted": false,
      "Name": "Che (Dep: Alice, Exact Age)",
      "CreatedDate": "2019-09-24T05:48:40.000+0000",
      "CreatedById": "0054P00000AAsNCQA1",
      "LastModifiedDate": "2019-09-24T05:48:40.000+0000",
      "LastModifiedById": "0054P00000AAsNCQA1",
      "SystemModstamp": "2019-09-24T05:48:40.000+0000",
      "alyssa__CensusId__c": "a4D4P000000hhDkUAI",
      "alyssa__AgeAsOfToday__c": 19,
      "alyssa__Birthdate__c": "2000-09-23",
      "alyssa__ClassCodes__c": "Che",
      "alyssa__FirstName__c": "Che (Dep: Alice, Exact Age)0",
      "alyssa__Gender__c": "Female",
      "alyssa__HasSpouse__c": false,
      "alyssa__IsFamily__c": false,
      "alyssa__IsOptOut__c": false,
      "alyssa__IsPrimaryMember__c": false,
      "alyssa__IsSpouse__c": false,
      "alyssa__MemberIdentifier__c": "Che0",
      "alyssa__MemberName__c": "Che (Dep: Alice, Exact Age)0 Che (Dep: Alice, Exact Age)",
      "alyssa__NumberOfDependents__c": 0,
      "alyssa__PrimaryMemberIdentifier__c": "Alice",
      "alyssa__TotalDependents__c": 0
    }
  ],
  "error": "OK"
}
```