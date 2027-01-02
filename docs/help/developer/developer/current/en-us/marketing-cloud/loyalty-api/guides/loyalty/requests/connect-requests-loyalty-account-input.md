---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b39843ebcd762966fd44aea91a8a7e25bb0487ea6862bc96631bb557523cbb6
title: Loyalty Account Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-loyalty-account-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-account-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf4fa22b297a34f536ac1cc9c72f41dc363b2e67175dd52868722177556c1ae8
products:
  - Loyalty Management
---

# Loyalty Account Input

Input representation for creating a business account for the member.

## Root XML tag

`<loyaltyAccountInput>`

## JSON example


```nolang
{
  "associatedAccountDetails": {
    "name": "Name1",
    "phone": "908989898",
    "website": "www.ab.com",
    "allowDuplicateRecords": "false",
    "additionalAccountFieldValues": {
      "attributes": {
        "CustomNumber__c": "20.0"
      }
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalAccount​FieldValues`|Map\<String, String>|The additional attribute values that must be saved in the account record.|Optional|55.0|
|`allowDuplicateRecords`|Boolean|Indicates whether a duplicate member record can be created, when an existing record with identical details exists in the org. This parameter works in conjunction with your Duplicate Rules. A Duplicate Rule's **Action on Create** setting determines if Salesforce allows or blocks a potential duplicate. For instructions on configuring these rules, see [Manage Duplicate Records](https://help.salesforce.com/s/articleView?id=sales.managing_duplicates_overview.htm&type=5). The default value is `True`.|Optional|55.0|
|`name`|String|Name of the account.|Required|55.0|
|`phone`|String|The phone number associated with the account.|Optional|55.0|
|`website`|String|The website associated with the account.|Optional|55.0|

