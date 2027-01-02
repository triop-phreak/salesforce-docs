---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d622a0509af1f533fa9d252101cb3f93dae4427d99dfb5a68ff90a18b2ed8531
title: Update Service Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/requests/connect-requests-update-service-request-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-update-service-request-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8287bbbc473a46b0bfaf7b47783ef610ca026ec7bdb9a77525f1c53b157fa62b
products:
  - Industry Solutions
---

# Update Service Request Input

Identifiers and attribute values used to apply a partial update to an existing service catalog request. Specify a service catalog request ID, a process type ID, or both.

## JSON Example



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

## Properties

| Name                      | Type   | Description                                                                                                             | Required or Optional | Available Version |
| ------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `attributes`              | Object | Map of attribute API names to new values for process type, context parameter, or custom attributes.                     | Optional             | 68.0              |
| `context`                 | Object | Nested context attribute structure persisted via Context Service.                                                       | Optional             | 68.0              |
| `processTypeId`           | String | ID of the process type (Case, Incident, or Service Request) to update. Optional if you specify serviceCatalogRequestId. | Optional             | 68.0              |
| `serviceCatalogRequestId` | String | ID of the service catalog request to update. Optional if you specify processTypeId.                                     | Optional             | 68.0              |
