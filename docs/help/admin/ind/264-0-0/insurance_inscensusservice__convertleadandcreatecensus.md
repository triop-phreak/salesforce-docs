---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4f5560876d254cb8f937ebe81582738e71b1a7dfbf3bd216a2446b6e8d9a73a
title: InsCensusService:convertLeadAndCreateCensus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__convertleadandcreatecensus.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__convertleadandcreatecensus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: febbf67e9428507908ed5fd2634be8057b1d003c4b0b7dd1386a8993abc639f5
description: Use this service to extend the Lead Conversion Salesforce feature, allowing users to include Lead census information and map this data to the Vlocity Group Account Census objects while converting the Lead.
products:
  - Insurance
release: "264"
---
# InsCensusService:convertLeadAndCreateCensus

Use this service to extend the Lead Conversion Salesforce feature, allowing users to include Lead census information and map this data to the Vlocity Group Account Census objects while converting the Lead.

Class: `InsCensusService`

Method: `convertLeadAndCreateCensus`

## How It Works

When the `convertLeadtoAccount` option is used to convert a lead, the service converts `InsuredGroupCensus__c` to `GroupCensus__c` and `InsuredGroupCensusMembers` to `GroupCensusMembers__c`.

This service uses two objects:

- InsuredGroupCensus\_\_c—This object captures the census at the lead stage. The census provides a statistical snapshot of eligible members of a group (such as employees) and their dependents. This census data is used to score leads in a marketing context.
    
    If the Lead is converted to an Account (using the Salesforce Lead to Account conversion process), the census can then be converted to the Account Census Vlocity objects as well and be used in quote ratings.
- InsuredGroupCensusMember\_\_c—This object captures census members at the lead stage. It contains specific personal information about a census member (such as an employee) or dependent that is used by the insurance company to estimate the health care costs for the group.
    
    This object is the master-detail child object of the Insured Group Census object, above. This census data is only used for healthcare cost estimation after the corresponding `GroupCensus__c` and `GroupCensusMember__c` data is created from these sources (that is, `InsuredGroupCensus__c` and `InsuredGroupCensusMember__c`.

So here's how the service works:

1. The service takes the `insuredCensusId` as an Input and uses it to retrieve the `InsuredGroupCensus__`c object.
2. If the `convertLeadToAccount` remote option is true, it converts the attached `LeadId__c` into an Account; otherwise, it requires the `accountId` as an input.
3. The service then creates a `GroupCensus__c`, with a type Group, using the `InsuredGroupCensus__c`.
    
    Vlocity fieldMappers are used here. There are two maps for this service: a map for `InsuredGroupCensus__c` to `GroupCensus__c`; and a map for `InsuredGroupCensusMember__c` to `GroupCensusMember__c`.
    
    If the mapping configuration is not present, the `GroupCensus__c` record is created based on specific fields from the `InsuredGroupCensus__c` object.
    
    Mapping for `InsuredGroupCensusMember__c` to `GroupCensusMember__c` is as follows:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59443e188">
                  <p style="margin-bottom:0;">InsuredGroupCensusMember__c</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59443e194">
                  <p style="margin-bottom:0;">GroupCensusMember__c</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="InsuredGroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e188 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="GroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e194 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e188 ">
                  <p style="margin-bottom:0;">FirstName__c</p>
                </td>

                <td data-label="GroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e194 ">
                  <p style="margin-bottom:0;">FirstName__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e188 ">
                  <p style="margin-bottom:0;">LastName__c</p>
                </td>

                <td data-label="GroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e194 ">
                  <p style="margin-bottom:0;">LastName__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e188 ">
                  <p style="margin-bottom:0;">BirthDate__c</p>
                </td>

                <td data-label="GroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e194 ">
                  <p style="margin-bottom:0;">BirthDate__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e188 ">
                  <p style="margin-bottom:0;">isPrimaryMember__c</p>
                </td>

                <td data-label="GroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e194 ">
                  <p style="margin-bottom:0;">isPrimaryMember__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e188 ">
                  <p style="margin-bottom:0;">NumberOfDependents__c</p>
                </td>

                <td data-label="GroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e194 ">
                  <p style="margin-bottom:0;">NumberOfDependents__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e188 ">
                  <p style="margin-bottom:0;">Gender__c</p>
                </td>

                <td data-label="GroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e194 ">
                  <p style="margin-bottom:0;">Gender__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e188 ">
                  <p style="margin-bottom:0;">Id</p>
                </td>

                <td data-label="GroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e194 ">
                  <p style="margin-bottom:0;">MemberIdentifier__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e188 ">
                  <p style="margin-bottom:0;">RelatedInsuredCensusMemberId__c</p>
                </td>

                <td data-label="GroupCensusMember__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e194 ">
                  <p style="margin-bottom:0;">PrimaryMemberIdentifier__c</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    Mapping for `InsuredGroupCensus__c` to `GroupCensus__c` is as follows:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59443e365">
                  <p style="margin-bottom:0;">InsuredGroupCensus__c</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59443e371">
                  <p style="margin-bottom:0;">GroupCensus__c</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="InsuredGroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e365 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="GroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e371 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e365 ">
                  <p style="margin-bottom:0;">EffectiveStartDate__c</p>
                </td>

                <td data-label="GroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e371 ">
                  <p style="margin-bottom:0;">EffectiveStartDate__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e365 ">
                  <p style="margin-bottom:0;">EffectiveEndDate__c</p>
                </td>

                <td data-label="GroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e371 ">
                  <p style="margin-bottom:0;">EffectiveEndDate__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e365 ">
                  <p style="margin-bottom:0;">CensusSource__c</p>
                </td>

                <td data-label="GroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e371 ">
                  <p style="margin-bottom:0;">CensusSource__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e365 ">
                  <p style="margin-bottom:0;">AccountId From Inputs Or Converted From Lead</p>
                </td>

                <td data-label="GroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e371 ">
                  <p style="margin-bottom:0;">GroupId__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="InsuredGroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e365 ">
                  <p style="margin-bottom:0;">CensusType__c</p>
                </td>

                <td data-label="GroupCensus__c" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e371 ">
                  <p style="margin-bottom:0;">Group</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d59443e365 d59443e371 ">
                  <p style="margin-bottom:0;">RecordTypeName of InsuredGroupCensus__c to get
                    RecordTypeId of GroupCensus__c then map that ID as RecordTypeId in
                    GroupCensus__c.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. The service then uses the `GroupCensus__c` ID, as generated in the previous step, to create `GroupCensusMember__c` records from the source `InsuredGroupCensusMember__c` records. The `GroupCensusMember__c` records are created as children of the `GroupCensus__c` record, as created in the previous step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    The `RelatedInsuredGroupCensusMemberId__c` field must be properly set in the `InsuredGroupCensusMember__c` records. This ensures that the mapping from dependent to primary works as expected.
    
    For every dependent, this must be set to the ID of the `InsuredGroupCensusMember__c` record which represents the corresponding primary member.
5. The service then maps the dependents using the aforementioned fields.

If the following custom field mappings do not exist, they're mapped explicitly in the code:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d59443e544">
              <p style="margin-bottom:0;">InsuredGroupCensusMember_c</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d59443e550">
              <p style="margin-bottom:0;">GroupCensusMember_c</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="InsuredGroupCensusMember_c" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d59443e544 ">
              <p style="margin-bottom:0;">Id</p>
            </td>

            <td data-label="GroupCensusMember_c" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d59443e550 ">
              <p style="margin-bottom:0;">MemberIdentifier__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="InsuredGroupCensusMember_c" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d59443e544 ">
              <p style="margin-bottom:0;">IsPrimaryMember_c</p>
            </td>

            <td data-label="GroupCensusMember_c" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d59443e550 ">
              <p style="margin-bottom:0;">IsPrimaryMember_c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="InsuredGroupCensusMember_c" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d59443e544 ">
              <p style="margin-bottom:0;">RelatedInsuredCensusMemberId_c</p>
            </td>

            <td data-label="GroupCensusMember_c" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d59443e550 ">
              <p style="margin-bottom:0;">PrimaryMemberIdentifier_c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="InsuredGroupCensusMember_c" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d59443e544 ">
              <p style="margin-bottom:0;">NumberOfDependents_c</p>
            </td>

            <td data-label="GroupCensusMember_c" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d59443e550 ">
              <p style="margin-bottom:0;">NumberOfDependents_c</p>
            </td>

          </tr>
        </tbody>
      </table>

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59443e639">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59443e645">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e639 ">
              <p style="margin-bottom:0;">
                <code>insuredGroupCensusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e645 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the <code>InsuredGroupCensus__c</code>
                to be converted.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e639 ">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e645 ">
              <p>Optional.</p>
              <p>Id of the Account the Census will be attached
                to.</p>
              <p style="margin-bottom:0;">This is ignored if the boolean value of
                <code>convertLeadToAccount</code>is true. In such a case, the new Census
                records are attached to the new Account created in the
                process.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59443e725">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59443e731">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e725 ">
              <p style="margin-bottom:0;">
                <code>convertLeadToAccount</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e731 ">
              <p>Boolean value.</p>
              <p style="margin-bottom:0;">If true, convert the lead attached to the
                <code>InsuredGroupCensus__c</code> into an Account.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e725 ">
              <p style="margin-bottom:0;">
                <code>recordTypeName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59443e731 ">
              <p>String.</p>
              <p style="margin-bottom:0;">String name of the Account
                Record type.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's a sample input JSON using `accountId` and `insuredCensusId`.

```
{
  "ContextId": "",
  "timeStamp": "2020-03-25T07:42:51.868Z",
  "userId": "0056g000003cVLZAA2",
  "userName": "ins-test09@vlocity.com",
  "userProfile": "System Administrator",
  "userTimeZone": -420,
  "userCurrencyCode": "USD",
  "sfdcIFrameOrigin": "https://ins-test09-dev-ed--instest09.visualforce.com",
  "sfdcIFrameHost": "web",
  "layout": "lightning",
  "isdtp": "p1",
  "id": "a236g000000NAibAAG",
  "vlcPersistentComponent": {},
  "accountId": "0016g00000Ir5LsAAJ",
  "insuredCensusId": "a5l6g000000RYasAAG"
}
```

## Output JSON

Here is a sample output JSON, with the `GroupCensus__c` information and the `GroupCensusMember__c` list with its information.

```
{
  "ContextId": "",
  "timeStamp": "2020-03-25T07:42:51.868Z",
  "userId": "0056g000003cVLZAA2",
  "userName": "ins-test09@vlocity.com",
  "userProfile": "System Administrator",
  "userTimeZone": -420,
  "userCurrencyCode": "USD",
  "sfdcIFrameOrigin": "https://ins-test09-dev-ed--instest09.visualforce.com",
  "sfdcIFrameHost": "web",
  "layout": "lightning",
  "isdtp": "p1",
  "id": "a236g000000NAibAAG",
  "vlcPersistentComponent": {},
  "accountId": "0016g00000Ir5LsAAJ",
  "insuredCensusId": "a5l6g000000RYasAAG",
  "censusMembers": [
    {
      "attributes": {
        "type": "instest09__GroupCensusMember__c",
        "url": "/services/data/v48.0/sobjects/instest09__GroupCensusMember__c/a4N6g0000013CP4EAM"
      },
      "Name": "Primary 1",
      "instest09__CensusId__c": "a4O6g000000AuJBEA0",
      "instest09__FirstName__c": "Primary",
      "instest09__LastName__c": "Primary",
      "instest09__Birthdate__c": "2020-03-03",
      "instest09__IsPrimaryMember__c": true,
      "instest09__MemberType__c": "Full Time",
      "instest09__NumberOfDependents__c": 0,
      "instest09__Gender__c": "Male",
      "instest09__MemberIdentifier__c": "a5k6g000000T7REAA0",
      "instest09__PrimaryMemberIdentifier__c": null,
      "Id": "a4N6g0000013CP4EAM"
    },
    {
      "attributes": {
        "type": "instest09__GroupCensusMember__c",
        "url": "/services/data/v48.0/sobjects/instest09__GroupCensusMember__c/a4N6g0000013CP5EAM"
      },
      "Name": "Dependent Child",
      "instest09__CensusId__c": "a4O6g000000AuJBEA0",
      "instest09__FirstName__c": "Child 1",
      "instest09__LastName__c": "Chila 1",
      "instest09__Birthdate__c": "2020-03-12",
      "instest09__IsPrimaryMember__c": true,
      "instest09__MemberType__c": null,
      "instest09__NumberOfDependents__c": 0,
      "instest09__Gender__c": "Male",
      "instest09__MemberIdentifier__c": "a5k6g000000T7RTAA0",
      "instest09__PrimaryMemberIdentifier__c": "a5k6g000000T7REAA0",
      "Id": "a4N6g0000013CP5EAM"
    },
    {
      "attributes": {
        "type": "instest09__GroupCensusMember__c",
        "url": "/services/data/v48.0/sobjects/instest09__GroupCensusMember__c/a4N6g0000013CP6EAM"
      },
      "Name": "Primary 2",
      "instest09__CensusId__c": "a4O6g000000AuJBEA0",
      "instest09__FirstName__c": "Primary 2",
      "instest09__LastName__c": "Primary 2",
      "instest09__Birthdate__c": "2020-03-04",
      "instest09__IsPrimaryMember__c": true,
      "instest09__MemberType__c": null,
      "instest09__NumberOfDependents__c": 0,
      "instest09__Gender__c": "Male",
      "instest09__MemberIdentifier__c": "a5k6g000000T7RJAA0",
      "instest09__PrimaryMemberIdentifier__c": null,
      "Id": "a4N6g0000013CP6EAM"
    },
    {
      "attributes": {
        "type": "instest09__GroupCensusMember__c",
        "url": "/services/data/v48.0/sobjects/instest09__GroupCensusMember__c/a4N6g0000013CP7EAM"
      },
      "Name": "Dependent Spouse",
      "instest09__CensusId__c": "a4O6g000000AuJBEA0",
      "instest09__FirstName__c": "Spouse 1",
      "instest09__LastName__c": "Spouse 1",
      "instest09__Birthdate__c": "2020-03-12",
      "instest09__IsPrimaryMember__c": true,
      "instest09__IsSpouse__c": true,
      "instest09__MemberType__c": null,
      "instest09__NumberOfDependents__c": 0,
      "instest09__Gender__c": "Female",
      "instest09__MemberIdentifier__c": "a5k6g000000T7ROAA0",
      "instest09__PrimaryMemberIdentifier__c": "a5k6g000000T7REAA0",
      "Id": "a4N6g0000013CP7EAM"
    }
  ],
  "censusMemberCount": 4,
  "census": {
    "attributes": {
      "type": "instest09__GroupCensus__c",
      "url": "/services/data/v48.0/sobjects/instest09__GroupCensus__c/a4O6g000000AuJBEA0"
    },
    "Name": "Test Insured Census",
    "instest09__EffectiveStartDate__c": "2020-03-26",
    "instest09__EffectiveEndDate__c": "2020-03-26",
    "instest09__CensusSource__c": "External",
    "instest09__GroupId__c": "0016g00000Ir5LsAAJ",
    "instest09__CensusType__c": "Group",
    "Id": "a4O6g000000AuJBEA0"
  },
  "error": "OK"
}
```