---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0008c12bb01aec8fbf3627100aa1896af12e7b04a285294f133c2bb6690fa013
title: InsCensusServiceStd:createUpdateAccounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__createaccounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createaccounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cebc17497c769300ae3a294cc8071acd1fd71765dd292a0d5e55e5620a4dd63a
description: Use this service to create Person Accounts for the members in the given census. It also updates the existing person accounts using the duplicateKeys parameter.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:createUpdateAccounts

Use this service to create Person Accounts for the members in the given census. It also updates the existing person accounts using the `duplicateKeys` parameter.

Class: `InsCensusServiceStd`

Method: `createUpdateAccounts`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Person Accounts must be enabled in the org when using this service.

## How it Works

To create person accounts for the members in the given census, this service:

1. Retrieves the list of ​`GroupCensusMember​​` records based on `censusMemberIds​.`
2. Creates a Person Account for each ​`GroupCensusMember`​​.
3. The following four fields, along with mapping are copied from `GroupCensusMember` to the Account record.
    
     
    | GroupCensusMember | Account |
    | --- | --- |
    | FirstName | FirstName |
    | Lastname | LastName |
    | Email | PersonEmail |
    | Birthdate | PersonBirthdate |
4. If you provide `duplicateKeys` parameter in the input, the service uses the list of comma-separated fields of Account object for identifying the duplicate records. If there is an existing Account record with the same values for these fields, then the service uses the existing Account record. If there is no `duplicateKeys` parameter, the service creates a new Account record for each census member.
    
    1. The fields passed in `duplicateKeys` must be a subset of the fields that are copied to the Account record. If you pass any other fields, they're ignored during duplicate detection.
5. Updates the ​`AccountId`​ and ​`ContactId`​​ fields of the census member.
6. Sets ​`GroupCensusMember.AccountId`​ as the ID of the newly created Person Account and ​`GroupCensusMember.ContactId​​` as the corresponding Contact record.
7. The service creates a user record for the `GroupCensusMember` records whose `IsPortalUser` is true. It uses `emailEncoding`, `localeSID`, `languageLocale`, `timeZoneSID` and `profileId` fields to create a User record.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353062e239">Option​</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353062e242">​Description​</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e239 ">​​​<code>censusMemberIds</code>​​​</td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e242 ">
              <p>​Required.​</p>
              <p style="margin-bottom:0;">List of <code>GroupCensusMember</code> record Ids for which Account records are created. ​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e239 ">
              <code>​​​duplicateKeys​​​</code>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e242 ">
              <p style="margin-bottom:0;">A string of comma-separated fields of Account object for checking duplicate against existing Account records. ​Example: <code>FirstName</code>, <code>LastName</code>, <code>BirthDate</code>​. If you don't use this option, all the duplicate fields are ignored.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e239 ">​​​<code>personAccountRecordType​​​</code> </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e242 ">
              <p>​Optional.​</p>
              <p style="margin-bottom:0;">The record type of the person account.​​ If the value isn't passed, it defaults to Person Account.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e239 ">​​​<code>emailEncoding​​​</code> </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e242 ">
              <p>​Required.​</p>
              <p style="margin-bottom:0;">The encoding format for creating a user record.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e239 "><code>​​​localeSID</code>​​​</td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e242 ">
              <p>​Required.​</p>
              <p style="margin-bottom:0;">The security identifier of the geographical location.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e239 "><code>​​​languageLocale</code>​​​</td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e242 ">
              <p>Required. ​</p>
              <p style="margin-bottom:0;">The security identifier of the language.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e239 ">
              <code>​timeZoneSID​</code>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e242 ">
              <p>Required.​</p>
              <p style="margin-bottom:0;">The security identifier of the time zone.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e239 ">​<code>profileId​</code> </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d353062e242 ">
              <p>Required.​</p>
              <p style="margin-bottom:0;">The ID of the profile record that is associated with the user record.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

There’s no input JSON required for this service.

## Output JSON

The output JSON is a list of account Ids of successfully created or update `GroupCensusMember` records.

Ids of `GroupCensusMember` records:

```json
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

Ids of `Contact` records:

```json
{    
    "accountIds": [
        "003RO000002yi8iYAA",
        "003RO000002yi8dYAA"
    ]
}
```