---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4870a9af558eaeb8cf307d2e01c207aebb966bcef51de5f1c4afa9cb99f6580c
title: Flow for Public Sector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/psc-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psc-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bfaa911ce1631a10a196eac598cbb9d286f8ffe649d4ec2a3d8bc001fa1afa3
products:
  - Public Sector
---

# Flow for Public Sector

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

Public Sector exposes additional actionType values for the FlowActionCall Metadata type.

## FlowActionCall

Public Sector exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall Metadata Type, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required. The action type. Additional valid values only for Public Sector include:

    -   `bulkEnqueuePostingsToGenLeads`—Enqueues active recruitment postings so that matching candidates are sourced as lead records. Available in API version 68.0 and later.
    -   `createBenefitDisbursement`—Create a benefit disbursement for an eligible benefit assignment. For example, create a benefit disbursement request to offer monetary benefits through direct cash assistance or subsidies. Available in API version 57.0 and later.
    -   `invocableCallContentSearch`—Searches content stored in files, including images, audio recordings, video footage, and PDF documents that are stored in external storage systems, and returns matching files with specific citations. Available in API version 68.0 and later.
    -   `runRecordAggrBatchProcDef`—Runs a Data Processing Engine definition to process an asynchronous batch job that creates or updates record aggregation results. Available in API version 59.0 and later.

