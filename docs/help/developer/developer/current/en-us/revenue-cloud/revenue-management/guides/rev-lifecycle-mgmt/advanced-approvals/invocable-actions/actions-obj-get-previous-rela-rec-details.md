---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50067b502dbe0103fb2fb659fa1902a3311591601ca19f3c28a8aca5eae345b9
title: Get Previous Related Record Details Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/advanced-approvals/invocable-actions/actions-obj-get-previous-rela-rec-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-get-previous-rela-rec-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad6be8e04515abd24b749a049794e709af43f92ff86a22d740ef877a6796e327
products:
  - Revenue Cloud
---

# Get Previous Related Record Details Action

Get the related record details submitted for approval before the current approval submission. The details are required for approval steps that use custom logic for auto-approvals.

This Apex action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getPreviousRelaRecDetails`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`flowOrchestrationInstanceId`|string|Required. The ID of the flow orchestration instance associated with the approval submission.|
|`stepApiNamesList`|string|Required. The comma-delimited list of step API names to retrieve previous related record details for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`previousRelatedRecordDetails`|sObject.|The collection of previous related record details for approval steps that use custom logic for auto-approvals.|

## Usage

To use this Apex action in approval workflows, see [Define Rules and Conditions for Auto-Approval Resubmissions](https://help.salesforce.com/s/articleView?id=ind.approvals_define_custom_logic_auto_approvals.htm).

## Example

**POST**

Here's a sample request for the Get Previous Related Record Details action.


```nolang
{
  "flowOrchestrationInstanceId": "0jEDU0000001zeN",
  "stepApiNameList": [
    "ManagerApprovalStep",
    "FinancialApprovalStep"
  ]
}
```

