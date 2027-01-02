---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fe68d6d0cf2fe7fef5c8a6e305805a4bfebdc23211f813c2d7f8a8125a0e3a9
title: Tag Values Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-tag-values-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-tag-values-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 427f1af9b2baa55438439615c7e11af3ff90ef6b6cf08022a8e0b84234d37b0a
products:
  - Industry Solutions
---

# Tag Values Input

Input representation of the list of Tag Names to be updated and their values.

## JSON Example



```nolang

                {
                    "tagName": "Name",
                    "tagValue": "updatedAccount"
                },
                {
                    "tagName": "City",
                    "tagValue": "Bangalore"
                }

```

## Properties

| Name       | Type   | Description                           | Required or Optional | Available Version |
| ---------- | ------ | ------------------------------------- | -------------------- | ----------------- |
| `tagName`  | String | Name of tag thats need to be updated. | Required             | 63.0              |
| `tagValue` | String | Updated value of tags.                | Required             | 63.0              |
