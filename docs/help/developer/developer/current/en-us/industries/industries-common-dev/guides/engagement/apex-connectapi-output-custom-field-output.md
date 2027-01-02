---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ec758ce7391cf6c68006e2c1cce888aab3a9ba25a874a4bcbd24aaa6c29a5bb
title: ConnectApi.EngagementCustomFieldsOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-output-custom-field-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-custom-field-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56801b4798e67539b2834d8a72068f1ee8b4223f3fa5988414e7ce44bb8f8459
products:
  - Industry Solutions
---

# ConnectApi.EngagementCustomFieldsOutput

Output representation for creating an engagement interaction, topic, or attendee record with a custom field.

| Property Name | Type                                                                                                                                         | Description                                           | Available Version |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ----------------- |
| `key`         | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | The name of a custom field from a Salesforce object.  | 56.0              |
| `value`       | `Object`                                                                                                                                     | The value of a custom field from a Salesforce object. | 56.0              |
