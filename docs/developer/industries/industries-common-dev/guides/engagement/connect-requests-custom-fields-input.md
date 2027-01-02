---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ee3b02bcf965e436f3969ab2e920b142871828d7473d2441ec0638ccd025622
title: Custom Fields Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-requests-custom-fields-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-custom-fields-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a62fa7ae67c893f29d5f573ad885839359a524099d5d749917e49920a9c8a996
products:
  - Industry Solutions
---

# Custom Fields Input

Input representation for creating an engagement interaction, topic, or attendee record with a custom field.

## Root XML tag

`<customFields>`

## JSON Example



```nolang
{
  "customFieldsList": {
    "key": "sampledata",
    "value": "test"
  }
}
```

## Properties

| Name    | Type   | Description                                         | Required or Optional | Available Version |
| ------- | ------ | --------------------------------------------------- | -------------------- | ----------------- |
| `key`   | String | The name of a custom field in a Salesforce object.  | Optional             | 56.0              |
| `value` | Object | The value of a custom field in a Salesforce object. | Optional             | 56.0              |
