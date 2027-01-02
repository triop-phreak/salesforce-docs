---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d75f0b6f90e8fdbc1260583790332a9d8f5c4a9b570f13df536654d3a886df1
title: Flow for Financial Services Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-meta-visual-workforce.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-meta-visual-workforce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8571a99da85e0acf7ea09be76883e404893555e0224ca6189bcb6fff53be215a
products:
  - Financial Services
---

# Flow for Financial Services Cloud

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

**See Also**  


-   [*Metadata API Developer Guide*: Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)

## Flow

Financial Services Cloud exposes additional FlowProcessType values on the Flow type in Metadata API.

### processType

-   **Field Type**: FlowProcessType (enumeration of type string)
-   **Description**: The type of the flow, as determined by the active version. Valid values added by Financial Services Cloud include:

    -   `FSCLending`—A flow for Financial Services Cloud Mortgage. This value is available in API version 46.0 and later.

## FlowActionCall

Financial Services Cloud exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

-   **Field Type**: InvocableActionType(enumeration of type string)
-   **Description**: Required. The action type. Additional valid values only for Financial Services Cloud include:

    -   `createCaseForFeeReversal`—Creates a case to request a fee reversal for a client. This value is available in API version 62.0 and later.
    -   `createFinancialRecords`—Creates person accounts, contacts, financial accounts, properties, assets, and liabilities from a residential loan application. This value is available in API version 49.0 and later.
    -   `createIntegrationPlan`—Creates an integration plan record based on an object by using Expression Sets to make decisions and Dynamic Fulfillment Orchestration to create related object records. This value is available in API version 60.0 and later.
    -   `getPicklistValues`—Get picklist values for the specified fields of an object.
    -   `publishActionableOrchSrcEvent`—Publish an actionable orchestration source event by using the payload current value and API name of the source object from a data object data change event.
    -   `rerunFlexibleHierarchies`—Re-run rule-based flexible hierarchies for a specified hierarchy definition. Supports scheduled flow execution for automated reconciliation. This value is available in API version 68.0 and later.
    -   `runIntegrationPlan`—Triggers an integration plan using Dynamic Fulfillment Orchestration, which ensures each callout happens at the right time by queuing it alongside its dependent steps. This value is available in API version 60.0 and later.
    -   `startFlexibleHierarchySync`—Start a job to check whether the specified rule-based flexible hierarchies are synchronized with their rules. Returns a Flexible Hierarchy Job Run ID for tracking the job. This value is available in API version 68.0 and later.

