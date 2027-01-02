---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3337ab4cd95926779e115685f3587fa2b9d1a6f72405e3d9362a194973917d1d
title: ProcessResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-process-processresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-process-processresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bb9ef10426b2ba5c1170584864c5e82277175e05b21c4685dc4003f4f67eb95
products:
  - Salesforce Platform
---

# ProcessResult

The [`process()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-process.md) call returns a ProcessResult object, which has the following properties, depending on the type of call (submit for approval or process object already submitted to for approval):

| Name             | Type    | Description                                                                                                                                                                                                                                         |
| ---------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actorIds`       | ID      | IDs of the users who are currently assigned to this approval step.                                                                                                                                                                                  |
| `entityId`       | ID      | The object being processed.                                                                                                                                                                                                                         |
| `errors`         | Error[] | The set of errors returned if the request failed.                                                                                                                                                                                                   |
| `instanceId`     | ID      | The ID of the [ProcessInstance](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processinstance.htm) associated with the object submitted for processing.                               |
| `instanceStatus` | string  | The status of the current process instance (not an individual object but the entire process instance). The valid values are “Approved,” “Rejected,” “Removed,” or “Pending.”                                                                        |
| `newWorkItemIds` | ID[]    | Case-insensitive IDs that point to [ProcessInstanceWorkitem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processinstanceworkitem.htm) items (the set of pending approval requests). |
| `success`        | boolean | `true` if processing or approval completed successfully.                                                                                                                                                                                            |
