---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3a45fd613fabb9e4193928e5504808d86b27befc23bc3e9b695da027c5f6bc7
title: Assignee Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-assignee-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assignee-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 198dac4385bb69fb682bba814f1177224d54e22638627ef300a2603cb25d406e
products:
  - Industry Solutions
---

# Assignee Input

Input representation for updating the assignee details of an actionable list member.

## JSON Example



```nolang
{
 "assignee": {
 "type": "RecordOwner",
 "name": ""
 }
}
```

## Properties

| Name   | Type   | Description                                                                         | Required or Optional | Available Version |
| ------ | ------ | ----------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `name` | String | Owner ID of the assignee of an actionable list member.                              | Required             | 57.0              |
| `type` | String | Type of the assignee. The assignee can be either a user or the owner of the record. | Required             | 57.0              |
