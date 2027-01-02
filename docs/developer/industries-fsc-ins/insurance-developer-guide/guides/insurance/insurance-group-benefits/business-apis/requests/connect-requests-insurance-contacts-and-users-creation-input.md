---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e12306cc7a4cac331ddf040f6a068050a04aa3dcd8197316ca744721b8836298
title: Insurance Contacts and Users Creation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-contacts-and-users-creation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contacts-and-users-creation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdb92016b784a87ea52e1f8345ec251613be895538da5c7f858845516ac3a2c0
products:
  - Insurance
---

# Insurance Contacts and Users Creation Input

Input representation for creating contacts and portal users from group census members.

## JSON Example

This is a sample JSON example with GroupCensusId.


```nolang
{
  "groupCensusId": "0rfxx0000000007AAA",
  "matchingKeyList": {
    "values": [
      "FirstName",
      "LastName"
    ]
  },
  "fieldMappings": {
    "data": {
      "FirstName": "FirstName",
      "Lastname": "LastName"
    }
  },
  "userDetails": {
    "profileId": "00exx000000mzxC",
    "localeSidKey": "en_US",
    "timeZoneSidKey": "America/New York",
    "languageLocaleKey": "en_US",
    "emailEncodingKey": "UTF-8"
  }
}
```

This is a sample JSON example with GroupCensusMembers.


```nolang
{
  "groupCensusMemberIdList": {
    "values": [
      "0r6xx0000000002AAA",
      "0r6xx000000004rAAA"
    ]
  },
  "matchingKeyList": {
    "values": [
      "FirstName",
      "LastName"
    ]
  },
  "fieldMappings": {
    "data": {
      "FirstName": "FirstName",
      "Lastname": "LastName"
    }
  },
  "userDetails": {
    "profileId": "00exx000000mzxC",
    "localeSidKey": "en_US",
    "timeZoneSidKey": "America/New York",
    "languageLocaleKey": "en_US",
    "emailEncodingKey": "UTF-8"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldMappings`|Map|Map of field API names from the Group Census Member object (key) to the Contact object (value).|Optional|65.0|
|`groupCensusId`|String|ID of the group census.|Optional|65.0|
|`groupCensusMember​IdList`|String[]|IDs of the group census members for whom you want to create contacts and users.<br/>If not provided, all members of the specified group census are processed.|Optional|65.0|
|`matchingKeyList`|String[]|List of field API names on the Group Census Member object that are used to identify and prevent the creation of duplicate contact records.<br/>The default fields are FirstName, LastName, Birthdate, Email, and Gender.|Optional|65.0|
|`userDetails`|[Portal User Creation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-portal-user-creation-input.md)|Details to create portal users.<br/>This property is required if the `createPortalUsers` parameter in the method call is set to `true`.|Optional|65.0|

