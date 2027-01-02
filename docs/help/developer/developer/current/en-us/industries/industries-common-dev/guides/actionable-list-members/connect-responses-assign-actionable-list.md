---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20881d51ac7d2690abdec3b6ae7fd3aced77085c1491833e29080ad20360ef75
title: Assign Actionable List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-responses-assign-actionable-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-assign-actionable-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c40635860cef1d0e26ed9a52c03fbb8e35fc7b6cdd943327b9db04ed625711c5
products:
  - Industry Solutions
---

# Assign Actionable List

Output representation of the actionable list assignment request.

## JSON Example



```nolang
{
  "actionableListId": "012000000000000AAA",
  "status": {
    "code": 200,
    "message": "The actionable list is assigned successfully."
  }
}
```

## Properties

| Property Name      | Type                                                                    | Description                      | Filter Group and Version | Available Version |
| ------------------ | ----------------------------------------------------------------------- | -------------------------------- | ------------------------ | ----------------- |
| `actionableListId` | String                                                                  | ID of the actionable list record | Small, 57.0              | 57.0              |
| `status`           | [Sales Excellence Status](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-sales-excellence-status.md) | Status of the API request        | Small, 57.0              | 57.0              |
