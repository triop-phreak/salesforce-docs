---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4fc6d25d32637fd391d35b19ed1e0725dc8af45f426b034c48a42fd9e57a34f
title: Clause Versions Bulk Update (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/resources/connect-resources-compliance-bulk-update.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-compliance-bulk-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cf56b0c760922986363231faf24f91ceddc72e8364c1a548748351c63123c1e
products:
  - Industry Solutions
---

# Clause Versions Bulk Update (POST)

Asynchronously bulk update the status for all the clause versions of the specified regulation version or policy version. This API supports bulk updating a maximum of 10,000 clauses at one time.

## Resource



```nolang
/connect/compliance/clause-versions/bulk-status-update
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/compliance/clause-versions/bulk-status-update
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "recordId": "00v00000000PP2",
  "targetStatus": "Active"
}

```

### Properties

| Name           | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Required or Optional | Available Version |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `recordId`     | String | ID of the policy or regulation version record to update the clause versions for.                                                                                                                                                                                                                                                                                                                                                                                                                                   | Required             | 65.0              |
| `targetStatus` | String | Target status that you want to update the clause versions to.<br>Valid values are:<br><ul><li>`Active`</li><li>`Draft`</li><li>`PendingApproval`</li><li>`Published`</li><li>`Retired`</li><li>`Review`</li></ul><br>The `Active`, `Draft`, `Published`, and `Retired` statuses are applicable for both policy and regulation versions, and the associated cause version records.<br>The `PendingApproval` and `Review` statuses are applicable for only policy version and the associated clause version records. | Required             | 65.0              |

## Response Body for POST

[Clause Version Bulk Update Response](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-compliance-bulk-update-response.md)
