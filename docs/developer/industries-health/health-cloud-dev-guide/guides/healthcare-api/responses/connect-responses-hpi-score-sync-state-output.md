---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8d8fb0b01bc108ae1b4529d7ea5920c3131efb461f504c02113b00970ac2f1d
title: HPI Score Sync State Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-hpi-score-sync-state-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-hpi-score-sync-state-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 177fe65195c4898f17d9c22d11e3b51cbf1eacda31de466e20541f72f04db970
products:
  - Health
---

# HPI Score Sync State Output

Output representation of the score synchronization status request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`bulkJobId`|String|The ID of the bulk job that contains the score synchronization requests.|Small, 55.0|55.0|
|`errors`|String[]|The message associated with the synchronization status request, in case of failure.|Small, 55.0|55.0|
|`status`|String|The status of the score synchronization request for the specified score category.<br/>Possible values are:<br/><ul><li>`Idle`—Either no process is running or no requests for the specified category are pending.</li><li>`Not Started`—The synchronization process request is accepted, but hasn’t started yet.</li><li>`In Progress`—The synchronization request is in progress with the messaging queue.</li><li>`Bulk Job Submitted`—The scores are fetched from Data Cloud and the score records are submitted to the bulk job to be inserted into the HealthScore object.</li><li>`Failed`—Failure during the synchronization process.</li></ul>|Small, 55.0|55.0|

