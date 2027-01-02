---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c8c3463a0ba00af5f06bcbe3ba35bb37b29f4987c3e005863ab7891e92c43ef
title: Field Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/responses/connect-responses-field-error.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-field-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ed19e70857444daf2c9b6167654e63fd6aa35ed0bf60ae363efd9f7c314f0b3
products:
  - Industry Solutions
---

# Field Error

Details for one attribute that couldn't be updated on a service catalog request.

## JSON Example



```nolang
{
  "field": "Description",
  "label": "Description",
  "reasonCode": "WRONG_STATUS",
  "currentStatus": "Closed",
  "message": "This field can't be updated while the request is in 'Closed' status."
}
```

## Properties

| Property Name   | Type   | Description                                                                                                                        | Filter Group and Version | Available Version |
| --------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `currentStatus` | String | Current status of the process type record when reasonCode is WRONG_STATUS.                                                         | Small, 68.0              | 68.0              |
| `field`         | String | API name of the field that can't be updated.                                                                                       | Small, 68.0              | 68.0              |
| `label`         | String | Display label of the field.                                                                                                        | Small, 68.0              | 68.0              |
| `message`       | String | Localized message that describes why we can't update the field.                                                                    | Small, 68.0              | 68.0              |
| `reasonCode`    | String | Machine-readable reason code. Possible values are NOT_AVAILABLE, NO_PERMISSION, WRONG_STATUS, or CONCURRENCY_CONFLICT (retriable). | Small, 68.0              | 68.0              |
