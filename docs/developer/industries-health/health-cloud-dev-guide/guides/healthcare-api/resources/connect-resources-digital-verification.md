---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b612fe9af6e5baef1ec3faba6127cbf34939c51e82b26701a972b49325e0834
title: Digital Verification (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-digital-verification.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-digital-verification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cc62fc8bfc9e7e297c6f48fdd64f2487b6376feb6145e3216146ef65c74d271
products:
  - Life Sciences
---

# Digital Verification (POST)

Perform verification for the digital verification records within advanced therapy management.

## Resource


```nolang
/connect/health/advanced-therapy-management/digital-verification
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v60.0/connect/health/advanced-therapy-management/digital-verification
```

## Available Version

60.0

## HTTP Methods

POST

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
|`user​Credentials`|[User Credentials Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-user-credentials-input.md)|Authentication credentials of the user performing the digital verification.|Required|60.0|
|`digital​Verification​InputFields​Map`|[Digital Verification Input Fields Map](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-digital-verification-input-fields-map.md)|Map structure holding key-value pairs of digital verification input fields.|Required|60.0|

## Response Body for POST

[Digital Verification](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-digital-verification-output.md)

