---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 672a6478e7c1b1f8b9b65d85343fe10022cd803c21cd8d0f66a0f92bc60e8cd3
title: Preview Approval
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/advanced-approvals/business-apis/responses/connect-responses-preview-approval-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-preview-approval-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e5381f0f388f4b8bff781c803b51c42542b2adc3f1ca8e055af1beec8568d54
products:
  - Revenue Cloud
---

# Preview Approval

Output representation of the details of a preview approval request.

## JSON Example


```nolang
{
  "approvalChainItems": [
    {
      "approvalChainName": "FINANCE",
      "approvalItems": [
        {
          "stepApiName": "CPIFC",
          "approvalConditionName": "Payment Term Greater Than 90 Days",
          "assignedTo": "005XX000001ABCQYA4",
          "assigneeType": "User",
          "assigneeDetails": {
            "id": "005XX000001ABCQYA4",
            "name": "Sam Smith",
            "type": "User",
            "apiName": "",
            "email": "sam.smith@example.com"
          },
          "objectId": "0Q0bsOgSBEhlexWC3Q",
          "objectApiName": "Quote",
          "status": "Approved",
          "stage": {
            "apiName": "stage101",
            "label": "Stage 101"
          },
          "dependencies": [],
          "parents": [],
          "level": 1,
          "additionalFields": {
            "reviewedBy": "005CVxhW4MBIUbPYUX",
            "isEligibleForSmartApproval": true,
            "smartApprovalBasisWI": "000000000000000",
            "isAutoReviewed": false
          }
        },
        {
          "stepApiName": "CPIFC2",
          "approvalConditionName": "Payment Term Greater Than 90 Days",
          "assignedTo": "00GXX000001XYZA2A4",
          "assigneeType": "Group",
          "assigneeDetails": {
            "id": "00GXX000001XYZA2A4",
            "name": "Admin Group",
            "type": "Group",
            "apiName": "Admin_Group",
            "email": "admin.group@example.com"
          },
          "objectId": "0Q0bsOgSBEhlexWC3Q",
          "objectApiName": "Quote",
          "status": "In Progress",
          "stage": {
            "apiName": "stage101",
            "label": "Stage 101"
          },
          "dependencies": [
            "CPIFC"
          ],
          "parents": [
            "CPIFC"
          ],
          "level": 2,
          "additionalFields": {
            "reviewedBy": "00GvUUtUVGmTDUHU34",
            "isEligibleForSmartApproval": true,
            "smartApprovalBasisWI": "000000000000000",
            "isAutoReviewed": false
          }
        }
      ]
    }
  ],
  "flowOrchestrationDefinitionVersionId": "0jEDU0000001nZm",
  "status": "Success"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`approvalChain​Items`|[Preview Approval Chain Item](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-preview-approval-chain-item-output.md)[]|Details of the approval items of an approval chain.|Small, 65.0|65.0|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Small, 65.0|65.0|
|`error`|[Preview Approval Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-preview-approval-error.md)[]|Details of the error encountered during the processing of the API request.|Small, 65.0|65.0|
|`flowOrchestration​DefinitionVersion​Id`|String|ID of the flow orchestration definition version.|Small, 65.0|65.0|
|`status`|String|Status of the API request.|Small, 65.0|65.0|

