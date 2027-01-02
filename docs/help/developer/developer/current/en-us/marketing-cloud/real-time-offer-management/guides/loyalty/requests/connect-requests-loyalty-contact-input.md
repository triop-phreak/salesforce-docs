---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70bc04959db4247de901b80faeddcd0d05c14f06a8260b92c596b7e43732751e
title: Loyalty Contact Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-loyalty-contact-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-loyalty-contact-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f96318514d2eca2ff0012326444a9646926d3a92bd66272700816083a45fc8
products:
  - Marketing
---

# Loyalty Contact Input

Input representation of the loyalty program member’s person account.

## Root XML tag

`<loyaltyContactInput>`

## JSON example


```nolang
{
  "enrollmentDate" : "2021-01-01T00:00:00",
  "membershipNumber" : "Member1",
  "associatedContactDetails" : {
    "firstName" : "Name1",
    "lastName" : "Name2",
    "email" : "ab@gmail.com",
    "allowDuplicateRecords" : "false",
    "additionalContactFieldValues" : {
      "attributes" : {
        "PersonMailingCity" : "Delhi",
        "CustomNumber__c" : "20.0"      }
    }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalContact​FieldValues`|Map\<String, String>|The additional attributes that must be saved in the person account.|Optional|55.0|
|`allowDuplicate​Records`|Boolean|Indicates if a duplicate person account record can be created for a member when an existing person account record exists. This parameter works in conjunction with your Duplicate Rules. A Duplicate Rule's **Action on Create** setting determines if Salesforce allows or blocks a potential duplicate. For instructions on configuring these rules, see [Manage Duplicate Records](https://help.salesforce.com/s/articleView?id=sales.managing_duplicates_overview.htm&type=5). The default value is `True`.|Optional|55.0|
|`email`|String|Email ID of the person account.|Optional|55.0|
|`firstName`|String|First name of the person account.|Optional|55.0|
|`lastName`|String|Last name of the person account.|Required|55.0|
|`mobilePhone`|String|Mobile phone of the contact.|Optional|68.0|

