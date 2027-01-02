---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 403beae3fd37e31253c4dfbcbb0a0b99d5483e5d9c7f7d47821f23479064daaf
title: Custom Field Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-custom-field-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-custom-field-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a8eb2bd156b0ad5e9ad6b3c0501e91ff04fd7dccf05c718c05a32406b99227d
products:
  - Nonprofit
---

# Custom Field Details Input

Input representation of the custom fields for the request to incorporate custom attributes into records.

You can include the standard fields such as Description, EffectiveStartDate, and more in this request body. To include the standard fields in the request body, specify the API name of the standard field as the value of the `fieldName` property, and provide the value for the standard field in the `fieldValue` property.

## JSON Example

This example shows a sample request that includes a standard field.



```nolang
{
  "fieldName": "effectiveStartDate",
  "fieldValue": "2024-05-06"
}
```

This example shows a sample request that includes a custom field.



```nolang
{
  "fieldName": "TShirtSize__c",
  "fieldValue": "Medium"
}
```

## Properties

| Name         | Type   | Description                               | Required or Optional | Available Version |
| ------------ | ------ | ----------------------------------------- | -------------------- | ----------------- |
| `fieldName`  | String | API name of the custom or standard field. | Optional             | 60.0              |
| `fieldValue` | Object | Value of the custom or standard field.    | Optional             | 60.0              |
