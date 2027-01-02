---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7e2f40023d7e68773a359f4f01a023049e5405e1add8091521d551e42094e2f
title: Create Person Accounts and Users from Group Census Members Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-create-person-accounts-users-from-group-census.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-create-person-accounts-users-from-group-census.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b14274c08e2965151bdfd74c36c1af5b791fcf8c46f4b1d37454a9f8c28a717
products:
  - Insurance
---

# Create Person Accounts and Users from Group Census Members Action

Create person accounts and portal users for group census or group census members. This action supports bulk processing, custom field mapping, and duplicate detection.

This action supports bulk processing, custom field mapping, and duplicate record detection. It converts insurance group census members to Salesforce Person Accounts, enables member self-service through portal users, supports B2C enrollment workflows, and maintains relationship data for benefits administration and household grouping.

This action is available in API version 65.0 and later.

## Special Access Rules

The org must have Person Accounts and Digital Insurance Group Benefits enabled. To use this action, you need Census Management user access.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createAcctUsrFrGrpCens`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountFieldsMapping`|Apex-defined|Map of Group Census Member Object fields to Account fields.|
|`createPortalUsers`|boolean|Indicates whether portal users must be created ( `true` ) or not ( `false` ).|
|`emailEncodingKey`|string|Required if `createPortalUsers` is set to `true` . Email encoding key to use to create the user records. For example, ISO-8859-1 or UTF-8.|
|`groupCensusId`|string|Required if a list of `groupCensusMembers` isn't specified. ID of the group census to create person accounts and portal users for the associated group census members.|
|`groupCensusMembers`|sobject|Required if `groupCensusId` isn't specified. Group census member records to create person accounts and portal users.|
|`languageLocaleKey`|string|Required if `createPortalUsers` is set to `true` . Language to use to create the user records. For example, `fr` for French or `zh_Cw` for Chinese (Traditional).|
|`localeSidKey`|string|Required if `createPortalUsers` is set to `true` . Locale for the user, which affects the format of dates, times, and numbers.|
|`matchingKeysList`|string|Comma-separated list of account object fields to detect duplicate account records.|
|`profileId`|string|Required if `createPortalUsers` is set to `true` . ID of the profile to create the user records for.|
|`recordTypeName`|string|API name of the record type to create the person accounts for.|
|`timeZoneSidKey`|string|Required if `createPortalUsers` is set to `true` . Time zone for the user, such as America or Los_Angeles.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`createAccountsOutputRep`|Apex-defined|An Apex `ind_ins_grpben__AccountsAndUsersCreationOutput` record that contains the details of the results.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "groupCensusId": "0rfxx000000006dAAA",
      "recordTypeName": "IndividualMember",
      "matchingKeysList": ["PersonEmail", "LastName", "PersonBirthdate"],
      "accountFieldsMapping": [
        { "key": "FirstName__c", "value": "FirstName" },
        { "key": "LastName__c", "value": "LastName" },
        { "key": "Email__c", "value": "PersonEmail" },
        { "key": "Birthdate__c", "value": "PersonBirthdate" }
      ],
      "createPortalUsers": true,
      "profileId": "00exx000000n0ywAAA",
      "timeZoneSidKey": "America/New_York",
      "localeSidKey": "en_US",
      "emailEncodingKey": "UTF-8",
      "languageLocaleKey": "en_US"
    }
  ]
}
```

Sample Response


```nolang
{
  "outputs": [
    {
      "AccountsAndUsersCreationOutput": {
        "groupCensusId": "0rfxx000000006dAAA",
        "memberAccountDetails": [
          {
            "groupCensusMemberId": "0r6xx00000001tqAAA",
            "accountId": "001xx000003Ga7KAAS",
            "userId": "005xx000001X8vwAAC"
          }
        ],
        "errors": [
          {
            "code": "SF-0004-0054",
            "message": "Person Account already exists for member",
            "additionalInfo": [
              {
                "key": "memberId",
                "value": "0r6xx00000001u4AAA"
              }
            ]
          }
        ]
      },
      "isSuccess": true
    }
  ]
}
```

