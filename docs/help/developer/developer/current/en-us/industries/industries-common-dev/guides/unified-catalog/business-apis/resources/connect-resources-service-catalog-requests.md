---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf4063353d209514e8ffabb7e8eb33d19340e82cfc94ecb9999ab0b5e754a2d8
title: Service Catalog Requests (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/resources/connect-resources-service-catalog-requests.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-service-catalog-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76a775438c6e3fb8f2606ba46870e5a12075c5a9f00f91c6da327daac0191089
products:
  - Industry Solutions
---

# Service Catalog Requests (PATCH)

Update an existing service catalog request by sending only the attributes that changed. Identify the request with a service catalog request ID, a process type ID, or both.

## Resource



```nolang
/connect/service-automation/service-catalog-requests
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/service-automation/service-catalog-requests
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

PATCH

## Request Body for PATCH

### JSON Example



```nolang
{
  "processTypeId": "500xx000000bqHpAAI",
  "attributes": {
    "Priority": "High",
    "Description": "Updated description text"
  },
  "context": {
    "Default Section": {
      "Priority": "High"
    }
  }
}
```

### Properties

| Name                      | Type   | Description                                                                                                             | Required or Optional | Available Version |
| ------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `attributes`              | Object | Map of attribute API names to new values for process type, context parameter, or custom attributes.                     | Optional             | 68.0              |
| `context`                 | Object | Nested context attribute structure persisted via Context Service.                                                       | Optional             | 68.0              |
| `processTypeId`           | String | ID of the process type (Case, Incident, or Service Request) to update. Optional if you specify serviceCatalogRequestId. | Optional             | 68.0              |
| `serviceCatalogRequestId` | String | ID of the service catalog request to update. Optional if you specify processTypeId.                                     | Optional             | 68.0              |

## Response Body for PATCH

[Service Request Update Response](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-service-request.md)
