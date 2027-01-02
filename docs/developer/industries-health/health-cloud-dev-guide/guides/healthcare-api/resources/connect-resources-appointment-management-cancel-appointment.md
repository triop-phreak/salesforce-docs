---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ffbeafee1c073b6d20b6a290113a7ee9a4bf406a5467cd4741d791ec09a8d66
title: Cancel Appointment (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-appointment-management-cancel-appointment.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-appointment-management-cancel-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a235eb0eb72e76cba416abc5af06a6e015087f702f6f420d73d2ca73ceda64af
products:
  - Health
---

# Cancel Appointment (PATCH)

Cancel a health appointment.

## Resource


```nolang
/connect/health/appointment-management/​appointment/​{appointmentId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/health/appointment-management/​appointment/​08pxx0000004KxxAAE
```

## HTTP Methods

PATCH

## Request Body for PATCH


```json
{
  "id": "08pxx0000004KhxxAE",
  "status": "canceled"
}
```

## Request Parameters for PATCH

|Parameter Name|Type|Description|Required or Optional|Available version|
|--------------|----|-----------|--------------------|-----------------|
|`id`|String|ID of the appointment to cancel.|Required|65.0|
|`status`|String|Status to set the appointment to, ​as configured in Salesforce appointment statuses.|Required|65.0|

## Response Body for PATCH

[Cancel Appointment Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-appointment-management.md)

