---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57dec5ebb25697d132e38cfd122024e9482c3fcb52a90bf2624a100755679c04
title: Auto Assignee Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-auto-assignee-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-auto-assignee-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f2c5e2b5d458cd51c7a5d03f9812c3fba5eafd35adf2ef9b8af1b49e8e5fdde
products:
  - Industry Solutions
---

# Auto Assignee Input

Input representation for updating Auto Assignee.

## JSON Example



```nolang
{
  "type": "RecordOwner",
  "name": "RecordOwnerName"
}
```

## Properties

| Name   | Type   | Description                                                                                                                                                                       | Required or Optional | Available Version |
| ------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `name` | String | The name of assignee to which the new members in an actionable list are automatically assigned. In the case where the `type`is user, the userId must be passed in this attribute. | Optional             | 59.0              |
| `type` | String | The type of assignee to which the new members in an actionable list are automatically assigned.                                                                                   | Optional             | 59.0              |
