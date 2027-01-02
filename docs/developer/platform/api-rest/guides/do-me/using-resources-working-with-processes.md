---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e72b02ebe25908bc57b7e6c3fdba8c687ebb87f9c3f50b36c46c9b6d54b93c0b
title: Working with Approval Processes and Process Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/using-resources-working-with-processes.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/using-resources-working-with-processes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7dae0ec3999b7dc70eb15c52f3738ec5f18651cb70dea7014be040ddcc1c3d9
products:
  - Salesforce Platform
---

# Working with Approval Processes and Process Rules

The examples in this section use REST API resources to work with approval processes and process rules.

-   **[Get a List of All Approval Processes](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-approvals.md)**  


    Use the Process Approvals resource to get information about approvals.

-   **[Submit a Record for Approval](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-approvals-submit.md)**  


    Use the Process Approvals resource to submit a record or a collection of records for approval. Each call takes an array of requests.

-   **[Approve a Record](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-approvals-approve.md)**  


    Use the Process Approvals resource to approve a record or a collection of records. Each call takes an array of requests. The current user must be an assigned approver. The contextId is ID of the record to submit for approval..

-   **[Reject a Record](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-approvals-reject.md)**  


    Use the Process Approvals resource to reject a record or a collection of records. Each call takes an array of requests. The current user must be an assigned approver.

-   **[Bulk Approvals](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-approvals-bulk.md)**  


    Use the Process Approvals resource to do bulk approvals. You can specify a collection of different Process Approvals requests to have them all executed in bulk.

-   **[Get a List of Process Rules](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-rules.md)**  


    Use the Process Rules resource to get information about process rules.

-   **[Get a Particular Process Rule](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-rules-particular.md)**  


    Use the Process Rules resource and specify thesObjectName and workflowRuleId of the rule you want to get the metadata for.

-   **[Trigger Process Rules](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-rules-trigger.md)**  


    Use the Process Rules resource to trigger process rules. All rules associated with the specified ID will be evaluated, regardless of the evaluation criteria. All IDs must be for records on the same object.


