---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 353a5c459e6936c280f587437730cc5aafaf73e6a9484a403d55f519b8230536
title: Household Account Snapshot Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-client-snapshot.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-client-snapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee96bf2a7b574b30a43693fd262528bb4656e0628c8914556855f935106696c0
products:
  - Financial Services
---

# Household Account Snapshot Response

Output representation of the profile information for an account, including the account type and the requested primary member and account field details.

## JSON Example


```nolang
{
  "accountId": "001RO000002Kn4BYAS",
  "accountType": "HOUSEHOLD",
  "primaryMemberId": "001RO000002Kn5CZAT",
  "primaryMemberData": [
    {
      "fieldApiName": "Name",
      "dataType": "String",
      "label": "Name",
      "value": "Jane Smith",
      "metadata": null
    }
  ],
  "accountData": [
    {
      "fieldApiName": "FinServ__AUM__c",
      "dataType": "Currency",
      "label": "Assets Under Management",
      "value": "1250000",
      "metadata": null
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountData`|[Client Snapshot Field](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-client-snapshot-field.md)[]|List of fields associated with the account.|Big, 67.0|67.0|
|`accountId`|String|ID of the account to get the summary for.|Big, 67.0|67.0|
|`accountType`|String|Type of account, such as HOUSEHOLD. For non-household type accounts, the API shows an error. Valid values are INDIVIDUAL, HOUSEHOLD, and BUSINESS.|Big, 67.0|67.0|
|`primaryMemberData`|[Client Snapshot Field](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-client-snapshot-field.md)[]|List of fields associated with the primary member of the household account.|Big, 67.0|67.0|
|`primaryMemberId`|String|ID of the primary member of the household. Shows `null` if no primary member is configured for the household.|Big, 67.0|67.0|

