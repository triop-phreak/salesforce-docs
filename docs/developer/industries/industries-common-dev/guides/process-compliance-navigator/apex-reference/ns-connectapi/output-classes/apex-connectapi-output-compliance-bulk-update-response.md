---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99852efe85547583832578cb2b5c0da408882decafea949d4336b95e90313f53
title: ConnectApi.ComplianceBulkUpdateResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-compliance-bulk-update-response.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-compliance-bulk-update-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aaa05e2efcaf5bde3a9a0948d95af1ac9778005856a5b7815404fd1e68b6103
products:
  - Industry Solutions
---

# ConnectApi.ComplianceBulkUpdateResponse

Output representation of the details to asynchronously bulk update the status of the clause version records.

| Property Name | Type                                                                                                                                         | Description                                                                                                                                                                             | Available Version |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `message`     | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Error message when a bulk update operation fails.                                                                                                                                       | 65.0              |
| `status`      | `ConnectApi.BulkUpdate​StatusEnum`                                                                                                           | Status of the async bulk update operation.Valid values are:<ul><li>`Error`—Indicates that the request failed.</li><li>`Processing`—Indicates that the async job is submitted.</li></ul> | 65.0              |
