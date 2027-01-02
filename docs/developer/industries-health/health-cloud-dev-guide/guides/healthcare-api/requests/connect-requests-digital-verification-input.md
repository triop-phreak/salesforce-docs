---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7031a3eaf1e9d78ee2d78dc5a261d2ef56f90a68f385db6d434ff070d606d55d
title: Digital Verification Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-digital-verification-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-digital-verification-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5976dabcaffadcce886da8fa6cabba8822df46f3f01d39686be245cc3b96f1bc
products:
  - Life Sciences
---

# Digital Verification Input

Input representation of the request to perform verification tasks for digital verification records.

## JSON example


```nolang
{
  "digitalVerificationInputFieldsMap": {
    "VerificationStatusCategory": "Completed",
    "Comment": "done successfully",
    "VerificationSite": "USA"
  },
  "userCredentials": {
    "loginId": "sanampreet.singh@salesforce.com",
    "password": "123456"
  },
  "digitalVerificationId": "15Exx0000004CAeEAM",
sessionId:12Exz0022004CAfABM
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`digital​Verification​Id`|String|ID of the digital verification record for which the digital verification is to be performed.|Required|60.0|
|`sessionId`|String|ID that tracks the session established through a connected app or remote system in Salesforce.|Optional|60.0|
|`user​Credentials`|[User Credentials Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-user-credentials-input.md)|Authentication credentials of the user performing the digital verification.|Required|60.0|
|`digital​Verification​InputFields​Map`|[Digital Verification Input Fields Map](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-digital-verification-input-fields-map.md)|Map structure holding key-value pairs of digital verification input fields.|Required|60.0|

