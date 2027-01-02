---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14f37caf3722973d98b84bc4cccaef334a76ef0dcc126b8f2d36c9f2312d6ba1
title: Flow for Usage Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/metadata-types/usage-management-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/usage-management-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22b90b96d8e8d6eba7e09f0a088a5cb869ed4610e9ea8a427f70f292290d404f
products:
  - Revenue Cloud
---

# Flow for Usage Management

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Usage Management exposes additional actionType values for the FlowActionCall Metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values only for Usage Management include `invokeSummaryCreationService`—Invoke the service that creates various summaries, such as usage, ratable, and liable summaries where the usage amount is zero. The service also checks and updates the billing period of the usage entitlement account if the billing period is expired; `processConsumptionOverages`—Process consumption overages for the usage summary records with `SummaryComplete` status. This action uses the entitlement service to process the overages; `refreshUsageEntitlementBucket`—Refresh entitlements by evaluating the usage entitlement bucket records and creating a new usage entitlement entry; or `retriggerEntlCreaProc`—Retrigger entitlement creation process for failed or unprocessed assets.|

