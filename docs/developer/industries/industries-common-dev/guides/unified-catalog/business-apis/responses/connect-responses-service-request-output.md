---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b24e7f10567a7c27215b32bd2259fa0c9a80dd791b2c63f07c001a635af47c0
title: Service Request Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/responses/connect-responses-service-request-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-request-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 189219be3653bd9ed7ef743b7d813b029b6fb1a83ab338e2ee39117eb86a0423
products:
  - Industry Solutions
---

# Service Request Response

Identifier and status details returned after a service catalog request is created.

## JSON Example



```nolang
{
  "anchorEntityId": "001xx00000345AA",
  "anchorEntityNumber": "ACC-10231",
  "anchorObjectType": "Account",
  "serviceRequestId": "0kNxx0000007XYZ",
  "status": "Success"
}
```

## Properties

| Property Name        | Type   | Description                                                                | Filter Group and Version | Available Version |
| -------------------- | ------ | -------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `anchorEntityId`     | String | Identifier of the anchor entity associated with the newly created request. | Small, 63.0              | 63.0              |
| `anchorEntityNumber` | String | Display number of the anchor object linked to the request.                 | Small, 63.0              | 63.0              |
| `anchorObjectType`   | String | Object type of the anchor record, such as Account or Case.                 | Small, 63.0              | 63.0              |
| `serviceRequestId`   | String | Identifier of the created service catalog request.                         | Small, 63.0              | 63.0              |
| `status`             | String | Processing status of the create request operation.                         | Small, 63.0              | 63.0              |
