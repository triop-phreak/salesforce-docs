---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae72cc5011cdc8e43b86db556b23223ec72367547f978e123dcca4456f64ef38
title: InsCensusServiceStd:createContacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__createcontacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createcontacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 574534458e9072628fbc6e3e5bd010649166dc04f215ae26a29be72e79df97bd
description: Use this service to create Contacts for census members.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:createContacts

Use this service to create Contacts for census members.

Class: ​`InsCensusServiceStd`​​

Method: `createContacts`

## How It Works

1. The service uses the ​​`censusMemberIds`​​ to retrieve all related ​`GroupCensusMember​​` records that don't have a Contact record associated with them. ​ ​ ​
2. If the ​​`GroupCensusMember​​` has a linked Contact, the service skips it. ​ ​ ​
3. The service creates the Contact and links it into the ​​`GroupCensusMember​​` record.
4. ​ ​ ​ The service uses the `duplicateKeys` option to identify duplicates. If there is an existing Contact record with the same values for these fields, the service uses the existing Contact record. When there is no `duplicateKeys` parameter in the input, the service creates a new Contact record for each census member. ​ ​ ​
5. For each ​​`GroupCensusMember​​` the service checks ​`isPortalUser__c`​ field. If its value is ​true​​, the service creates a user if it is doesn't exist in the org (based on user email). ​
6. The service creates the user based on these required parameters: ​`emailEncoding`​​, ​`profileId`​​, `​timeZoneSID​​`, ​`localeSID`​​, and `​languageLocale`​​.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d373034e120">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d373034e126">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e120 ">
              <p style="margin-bottom:0;">
                <code>censusMemberIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e126 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">List of group census member Ids to create
                Contacts.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d373034e176">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d373034e182">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e176 ">
              <p style="margin-bottom:0;">
                <code>languageLocale</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e182 ">
              <p>Required.</p>
              <p>The local language of
                the user.</p>
              <p style="margin-bottom:0;">Example: <code>en_US</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e176 ">
              <p style="margin-bottom:0;">
                <code>localeSID&nbsp;</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e182 ">
              <p>Required.</p>
              <p>Location SID of the user.</p>
              <p style="margin-bottom:0;">Example:
                <code>en_US</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e176 ">
              <p style="margin-bottom:0;">
                <code>emailEncoding</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e182 ">
              <p>Email encoding type.</p>
              <p style="margin-bottom:0;">Example:
                <code>UTF-8</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e176 ">
              <p style="margin-bottom:0;">
                <code>profileId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e182 ">
              <p>Required.</p>
              <p>Profile Id of the users to be
                created</p>
              <p>Profile Id is the same as User Id.</p>
              <p style="margin-bottom:0;">For more
                info, refer to <a href="https://help.salesforce.com/s/articleview?id=000312782&amp;type=1" target="_blank">Find the Salesforce ID for a User or profile </a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e176 ">
              <p style="margin-bottom:0;">
                <code>timeZoneSID</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e182 ">
              <p>Time zone SID of user.</p>
              <p style="margin-bottom:0;">Example:
                <code>America/New_York</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e176 ">
              <p style="margin-bottom:0;">
                <code>duplicateKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d373034e182 ">
              <p>Comma-delimited field names to check for duplicate
                fields.</p>
              <p>Example: <code>FirstName</code>,
                <code>LastName</code>, <code>BirthDate</code>
              </p>
              <p style="margin-bottom:0;">If not used, the service ignores all duplicate fields. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

There is no input JSON required for this service.

## Output JSON

The service returns a list of contact Ids of successfully created census members.

Ids of `GroupCensusMember` records

```
{      
    "censusMemberIds": [
        "0r6RO0000000430YAA",
        "0r6RO000000042vYAA"
    ],
    "duplicateKeys": "FirstName,LastName"
    "emailEncoding": "UTF-8",
    "timeZoneSID": "America/New York",
    "languageLocale": "en_US",
    "localeSID": "en_US",
    "profileId": "00eRO000000OUVRYA4",
}
```

Ids of `Contact` records

```
{    
    "contactIds": [
        "003RO000002yi8iYAA",
        "003RO000002yi8dYAA"
    ]
}
```