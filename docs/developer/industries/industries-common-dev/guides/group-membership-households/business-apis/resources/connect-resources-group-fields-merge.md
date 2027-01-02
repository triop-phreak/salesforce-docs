---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0403550d0f1ce853bd0a7356da7d394affe329d54cf49f53921fde2ab3b30c1b
title: Group Fields (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/resources/connect-resources-group-fields-merge.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-group-fields-merge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df353bfd4504f3a905c9886b98eea1808b1ab26a399c627f94507ea92a87099b
products:
  - Industry Solutions
---

# Group Fields (GET)

Retrieve details from two party relationship groups.

## Resource



```nolang
/connect/group/group-fields
```

## Resource Example



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/group/group-fields?groupIds=<0wKRM000000001n2AA>,<0wKRM000000004n2YY>
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type     | Description                                                                          | Required or Optional | Available Version |
| -------------- | -------- | ------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `groupIds`     | String[] | Comma-separated list of the group IDs to merge the party relationship group details. | Required             | 58.0              |

## Response Body for GET

[Group Fields](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-merge-group-fields-output.md)
