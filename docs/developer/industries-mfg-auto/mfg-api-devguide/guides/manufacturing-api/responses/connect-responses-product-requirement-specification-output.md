---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8996abdeacf829022e6e9cacbbb40ee4917857451b4eb8d643231d8314ff6f4
title: Product Requirement Specification Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-product-requirement-specification-output.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-product-requirement-specification-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16f03461171f01b3859a645769099e0ca964baa27b5a72129379b3a760230a11
products:
  - Manufacturing
---

# Product Requirement Specification Output

Output representation of the resulting Product Requirement Specification data.

## JSON Example


```nolang
{
  "id": "0Dm5g000000KyZ3CAK",
  "name": "Pharmaceutical Grade Tablet Specification",
  "ownerId": "0055g000005OsYnAAK",
  "accountId": "0015g000005TjklAAC",
  "contactId": "0035g000005UmnoPQR",
  "status": "Active",
  "origin": "Customer Request",
  "priority": "High",
  "stage": "In Review",
  "latestVersionId": "0Dn5g000000LmN4CAK",
  "createdById": "0055g000005OsYnAAK",
  "lastModifiedById": "0055g000005OsYnAAK",
  "createdDate": "2024-01-15T10:30:00.000Z",
  "lastModifiedDate": "2024-01-20T14:45:00.000Z",
  "customAttributes": "{\"regulatoryCompliance\": \"FDA\", \"productLine\": \"Healthcare\"}",
  "productRequirementSpecificationVersions": [
    {
      "id": "0Dn5g000000LmN4CAK",
      "name": "Version 1.0",
      "version": 1
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountId`|String|The ID of the associated customer account.|Small, 66.0|66.0|
|`contactId`|String|The ID of the contact at the associated account.|Small, 66.0|66.0|
|`createdById`|String|The ID of the user who created the specification.|Small, 66.0|66.0|
|`createdDate`|String|The creation date and time of the specification.|Small, 66.0|66.0|
|`customAttributes`|String|A JSON string containing custom fields and their values.|Small, 66.0|66.0|
|`id`|String|The ID of the Product Requirement Specification.|Small, 66.0|66.0|
|`lastModifiedById`|String|The ID of the user who last modified the specification.|Small, 66.0|66.0|
|`lastModifiedDate`|String|The last modified date and time of the specification.|Small, 66.0|66.0|
|`latestVersionId`|String|The ID of the latest version of the specification.|Small, 66.0|66.0|
|`name`|String|The name of the Product Requirement Specification.|Small, 66.0|66.0|
|`origin`|String|The source that initiated the requirement.|Small, 66.0|66.0|
|`ownerId`|String|The ID of the user who owns the specification.|Small, 66.0|66.0|
|`priority`|String|The priority of the requirement.|Small, 66.0|66.0|
|`productRequirementSpecificationVersions`|[Product Requirement Specification Version Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-product-requirement-specification-version-output.md)[]|A list of versions for this specification.|Small, 66.0|66.0|
|`stage`|String|The current stage of the specification in its workflow.|Small, 66.0|66.0|
|`status`|String|The current status of the specification.|Small, 66.0|66.0|

