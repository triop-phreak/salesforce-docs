---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 584d54cf046bb27abd240649df7f96bbcdb1625f1bcb0fb79b447834a85c388f
title: Clause Versions Bulk Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/requests/connect-requests-compliance-bulk-update-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-bulk-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c10af1d004688750606f1c472709ddb48d2f7893ff712d9833ee6c4e27255e76
products:
  - Industry Solutions
---

# Clause Versions Bulk Update Input

Input representation to asynchronously bulk update the status of the clause version records.

## JSON Example



```nolang
{
  "recordId": "00v00000000PP2",
  "targetStatus": "Active"
}

```

## Properties

| Name           | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Required or Optional | Available Version |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `recordId`     | String | ID of the policy or regulation version record to update the clause versions for.                                                                                                                                                                                                                                                                                                                                                                                                                                   | Required             | 65.0              |
| `targetStatus` | String | Target status that you want to update the clause versions to.<br>Valid values are:<br><ul><li>`Active`</li><li>`Draft`</li><li>`PendingApproval`</li><li>`Published`</li><li>`Retired`</li><li>`Review`</li></ul><br>The `Active`, `Draft`, `Published`, and `Retired` statuses are applicable for both policy and regulation versions, and the associated cause version records.<br>The `PendingApproval` and `Review` statuses are applicable for only policy version and the associated clause version records. | Required             | 65.0              |
