---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0762436851be297dfd99aca9ba8874ce22a28f8b28be98c2270845814882b7e
title: ConnectApi.EngagementCustomFieldsInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-input-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47beb140f13fefb2958848575b8f07eed40182dc955bc0e67c490f815b3c949f
products:
  - Industry Solutions
---

# ConnectApi.EngagementCustomFieldsInput

Input representation for creating an engagement interaction, topic, or attendee record with a custom field.

| Property | Type                                                                                                                                         | Description                                         | Required or Optional | Available Version |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------- | ----------------- |
| `key`    | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | The name of a custom field in a Salesforce object.  | Optional             | 56.0              |
| `value`  | `Object`                                                                                                                                     | The value of a custom field in a Salesforce object. | Optional             | 56.0              |
