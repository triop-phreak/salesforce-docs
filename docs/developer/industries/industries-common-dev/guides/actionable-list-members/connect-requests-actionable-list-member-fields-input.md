---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8841d8b4c530b7b1bccda199d1dac4f36354552fe9fa68df48cdb7b145cef436
title: Actionable List Member Fields Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-actionable-list-member-fields-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-member-fields-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a869224c37b638f65e38baab5ce0d0611e2934426d6763d11109501e9232972c
products:
  - Industry Solutions
---

# Actionable List Member Fields Input

Input representation for updating an actionable list member record.

## JSON Example



```nolang
{
 "actionableListMemberFields": {
 "assignee": {
 "type": "RecordOwner",
 "name": ""
 }
 }
}

```

## Properties

| Name       | Type                                                 | Description                           | Required or Optional | Available Version |
| ---------- | ---------------------------------------------------- | ------------------------------------- | -------------------- | ----------------- |
| `assignee` | [Assignee Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assignee-input.md) | Assignee of an actionable list member | Required             | 57.0              |
