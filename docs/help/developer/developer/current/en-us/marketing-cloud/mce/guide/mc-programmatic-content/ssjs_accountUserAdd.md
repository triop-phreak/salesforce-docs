---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 613ece6ebcc5c310bc67f9ca7e6f4f129e7adbd7cb655154bbf1d7fe78ea8b21
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountUserAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountUserAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41e48099c8619fb0811f094a58a346f00e0f4a840088c1a33cbcbad668eeca77
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Creates a new account user based on the passed parameters

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                                                       |
| ------- | ------ | ------------ | ----------------------------------------------------------------- |
| **1**   | object | **Required** | A JSON object representing the properties of the new account user |

## Example

This sample code adds a new account user and specifies both a default business unit as well as associated business units for the user based on the provided external keys:

```
var newUser = {
    "Name" : "Andrea Cruz",
    "UserID" : "acruz",
    "Password" : "PASSWORD",
    "Email" : "acruz@example.com",
    "ClientID" : 123456789,
    "DefaultBusinessUnitKey": "childBUKey",
    "AssociatedBusinessUnits" : ["childBUKey", "grandchildBUKey"]
};

var status = AccountUser.Add(newUser);
```
