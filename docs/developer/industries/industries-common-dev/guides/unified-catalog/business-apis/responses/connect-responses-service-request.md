---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa41645bfcf9e2113c728b21f5390ffc621d6c8594677c5ab609f5953f1e429c
title: Service Request Update Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/responses/connect-responses-service-request.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f756b13aafb6dd0dee3cdb49baed7634bfb3628383d2313e5c54a42daded4b25
products:
  - Industry Solutions
---

# Service Request Update Response

Status, updated fields, and field-level errors returned after a service catalog request is updated.

## JSON Example



```nolang
{
  "status": "Failed",
  "serviceRequestId": "0Aaxx0000004C92CAE",
  "processTypeId": "500xx000000bqHpAAI",
  "recordNumber": "00001234",
  "processTypeObject": "Case",
  "updatedFields": [],
  "fieldErrors": [
    {
      "field": "Description",
      "label": "Description",
      "reasonCode": "WRONG_STATUS",
      "currentStatus": "Closed",
      "message": "This field can't be updated while the request is in 'Closed' status."
    }
  ]
}
```

## Properties

| Property Name       | Type                                              | Description                                                                                                                                       | Filter Group and Version | Available Version |
| ------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `fieldErrors`       | [Field Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-field-error.md)[] | One entry per attribute that couldn't be updated. The list is empty when there are no field-level errors, including when the whole request fails. | Small, 68.0              | 68.0              |
| `processTypeId`     | String                                            | ID of the process type (Case, Incident, or ServiceRequest).                                                                                       | Small, 68.0              | 68.0              |
| `processTypeObject` | String                                            | Object type of the process type.                                                                                                                  | Small, 68.0              | 68.0              |
| `recordNumber`      | String                                            | Name or number of the process type.                                                                                                               | Small, 68.0              | 68.0              |
| `serviceRequestId`  | String                                            | ID of the service catalog request that was updated.                                                                                               | Small, 68.0              | 68.0              |
| `status`            | String                                            | Outcome of the update. Possible values are Success or Failed.                                                                                     | Small, 68.0              | 68.0              |
| `updatedFields`     | String[]                                          | API names of the attributes that were successfully updated.                                                                                       | Small, 68.0              | 68.0              |
