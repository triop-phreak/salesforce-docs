---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df5f308fa4a7ccce7f4eb81651febca87a9401115494ea2a8478bf9b0d8195e7
title: InsCensusService:getMemberRatingFacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__getmemberratingfacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getmemberratingfacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69a20489465eff8070d2dc3ea9f23bd1e205a8d29d08b770fe34ea431cccaae2
description: Use this service to retrieve rating fact data for census members, for use as user Inputs for the InsProductService:getRatedProducts service.
products:
  - Insurance
release: "264"
---
# InsCensusService:getMemberRatingFacts

Use this service to retrieve rating fact data for census members, for use as user Inputs for the `InsProductService:getRatedProducts` service.

Class: `InsCensusService`

Method: `getMemberRatingFacts`

## How It Works

- JSON formatted userInputs of the census rating fact dataset are used to form `userInputs` for the `getRatedProducts` service.
- The `censusId` and `accountId` are used to retrieve the `GroupCensus__c` object.
- The `censusId` is used to retrieve the `GroupCensusMember__c` object, which generates the user inputs using the `GroupCensus__c` product.
- Details for the rating fact, and it’s attribute selected values, are then iterated to each `GroupCensusMember__c`.
- If `includeContributionInUserInput` is true, all contributions are added to the `userInputs`.

## Inputs/Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387740e132">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387740e138">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d387740e132 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d387740e138 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the census with members to
                retrieve.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d387740e132 ">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d387740e138 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Id of Account for census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d387740e132 ">
              <p style="margin-bottom:0;">
                <code>productCategory</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d387740e138 ">
              <p>Optional.</p>
              <p>String value.</p>
              <p style="margin-bottom:0;">The productCategory,
                used to group class contributions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d387740e132 ">
              <p style="margin-bottom:0;">
                <code>includeContributionInUserInput drBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d387740e138 ">
              <p>Boolean.</p>
              <p>Used to determine if contributions will be
                added to the userInputs on the output.</p>
              <p style="margin-bottom:0;">Default =
                false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

Below is the sample output of `userInputs` on a census with three members and the attribute selected values of the rating fact attached to the census (`MEMBERAGE` and `MEMBERGENDER`).

```
{
  "ContextId": "",
  "timeStamp": "2019-08-02T14:03:20.161Z",
  "userId": "0056F0000077bTYQAY",
  "userName": "jsmith@company.com",
  "userProfile": "System Administrator",
  "userTimeZone": -420,
  "userCurrencyCode": "EUR",
  "sfdcIFrameOrigin": "https://company.com",
  "sfdcIFrameHost": "web",
  "layout": "lightning",
  "isdtp": "p1",
  "id": "a1e6F000004RDdXQAW",
  "vlcPersistentComponent": {},
  "censusId": "a396F000001KurRQAS",
  "userInputs": [
    {
      "JLRF.MEMBERGENDER": "Female",
      "JLRF.MEMBERAGE": 33
    },
    {
      "JLRF.MEMBERGENDER": "Male",
      "JLRF.MEMBERAGE": 49
    },
    {
      "JLRF.MEMBERGENDER": "Male",
      "JLRF.MEMBERAGE": 35
    }
  ],
  "error": "OK"
}
```