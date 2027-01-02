---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c239df761dd774fd9a86ddc5d1c8ce68c5e5f02cab02e30a4c2ba921da3d9f9e
title: ConnectApi.ComplianceBulkUpdateInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-compliance-bulk-update.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-compliance-bulk-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 481acae9a0320fda7c1207df28889089e43fcc62b5e5c058b68a7af25d716c5d
products:
  - Industry Solutions
---

# ConnectApi.ComplianceBulkUpdateInput

Input representation to asynchronously bulk update the status of the clause version records.

| Property       | Type                                                                                                                                         | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Required or Optional | Available Version |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `recordId`     | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | ID of the policy or regulation version record to update the clause versions for.                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required             | 65.0              |
| `targetStatus` | `ConnectApi.​BulkUpdateTarget​StatusEnum`                                                                                                    | Target status that you want to update the clause versions to.<br>Valid values are:<br><ul><li>`Active`</li><li>`Draft`</li><li>`PendingApproval`</li><li>`Published`</li><li>`Retired`</li><li>`Review`</li></ul><br>The `Active`, `Draft`, `Published`, and `Retired` statuses are applicable for both policy and regulation versions, and the associated cause version records.<br>The `PendingApproval` and `Review` statuses are applicable for only the policy version and the associated clause version records. | Required             | 65.0              |
