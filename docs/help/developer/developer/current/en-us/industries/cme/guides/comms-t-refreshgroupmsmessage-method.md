---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ce44f4ecd76bbaaae1c9a4ef0dec504c27196384500f94b448f783c16a03207
title: refreshGroupMSMessage Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-refreshgroupmsmessage-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-refreshgroupmsmessage-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9ee8ba031ad21c83a4ee38df32ae9a8eb587a883d7d1cf6b5120e5a336ceead
products:
  - Industry Solutions
---
# refreshGroupMSMessage Method

Regenerates all the messages of a group.



## Class






## Input Parameters



| Parameter | Required | Description                                          |
| --------- | -------- | ---------------------------------------------------- |
| groupId   | Required | Group ID for the message that needs to be populated. |

## Output Parameters

This method has no return data other than error messages.

## Example Input Data



```
{"groupId": "a3W5g000000LNyxEAG"}
```

## Example Output Data



```
{"errorCode":"INVOKE-200", "error": "OK"}
```
