---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0428ce68634966cda024968d8805225fa3eb40581542861bba0055f2bfa76a13
title: InsCensusService:createContacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__createcontacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__createcontacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8813e86001c847689d0f7e096d8ac95c3d34992474e9ec96257ffd448a0d5a05
description: Use this service to create Contacts for census members and community (portal) users.
products:
  - Insurance
release: "264"
---
# InsCensusService:createContacts

Use this service to create Contacts for census members and community (portal) users.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:createContacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createcontacts.htm&release=264.0.0&type=5 "Use this service to create Contacts for census members.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsCensusService`

Method: `createContacts`

## How It Works

- The service uses the `censusId` to retrieve all related `GroupCensusMember__c` records to create a Contact. If a list of `censusMemberIds` is supplied, Contacts will be created for each member.
- `censusId` takes precedence and ignores `censusMemberIds` if both are used as an input.
- If the `GroupCensusMember__c` already has a linked Contact the service will skip it.
- The service creates the Contact and links it into the `GroupCensusMember__c` record.
- For each `GroupCensusMember__c` the service will check `isPortalUser__c` field. If the field is set to `true`, the service will create a user if the user is not yet existing in the org (based on user email); otherwise it will be skipped.
- The user is created using the required parameters: `emailEncoding`, `profileId`, `timeZoneSID`, `localeSID`, and `languageLocale`.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143224e157">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143224e163">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e157 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e163 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of census used to create
                Contacts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e157 ">
              <p style="margin-bottom:0;">
                <code>censusMemberIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e163 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">List of census member Ids to create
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143224e235">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143224e241">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e235 ">
              <p style="margin-bottom:0;">
                <code>languageLocale</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e241 ">
              <p>Required.</p>
              <p>The local language of
                user.</p>
              <p style="margin-bottom:0;">Example: <code>en_US</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e235 ">
              <p style="margin-bottom:0;">
                <code>localeSID&nbsp;</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e241 ">
              <p>Required.</p>
              <p>Location SID of the user.</p>
              <p style="margin-bottom:0;">Example:
                <code>en_US</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e235 ">
              <p style="margin-bottom:0;">
                <code>emailEncoding</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e241 ">
              <p>Email encoding type.</p>
              <p style="margin-bottom:0;">Example:
                <code>UTF-8</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e235 ">
              <p style="margin-bottom:0;">
                <code>profileId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e241 ">
              <p>Required.</p>
              <p>Profile Id of the users to be
                created</p>
              <p>Profile Id is same as User Id.</p>
              <p style="margin-bottom:0;">For more
                info, refer to <a href="https://help.salesforce.com/articleview?id=000312782&amp;amp;language=en_us&amp;amp;type=1&amp;amp;mode=1" target="_blank">Find the Salesforce ID for a User or profile </a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e235 ">
              <p style="margin-bottom:0;">
                <code>timeZoneSID</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e241 ">
              <p>Time zone SID of user.</p>
              <p style="margin-bottom:0;">Example:
                <code>America/New_York</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e235 ">
              <p style="margin-bottom:0;">
                <code>duplicateKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143224e241 ">
              <p>Comma-delimited field names.</p>
              <p>Used to check for duplicate
                fields.</p>
              <p>Example: <code>FirstName</code>,
                <code>LastName</code>, <code>BirthDate</code>
              </p>
              <p>If not used,
                duplicate fields are ignored</p>
              <p style="margin-bottom:0;">NOTE: For custom fields, format is namespace followed by
                field name. For example: <code>vlocity_ins__Gender__c</code></p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

There is no input JSON required for this service.

## Output JSON

The output JSON result will be a list of contact Ids of successfully created census members.

```
{
  "contactIds": [
    "0031U00000pCm53QAC",
    "0031U00000pCm54QAC"
  ]
}
```