---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 932bdba67efb877fadaa149a29d57c1a75779eca87c27fe252f2a7a561513034
title: Import External Policy Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/responses/connect-responses-external-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-external-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 972ac6e258a6e64a1f3ee6f34edd10443f5b5ee7cdbbe5db42ce24884366a5cb
products:
  - Insurance
---

# Import External Policy Response

Output representation of imported external policy details.

## JSON Example

This example shows a sample success response.


```nolang
{
  "isSuccess": true,
  "policyId": "0YTxx0000000253GAA",
  "sourceSystem": "demo-pas",
  "policyNumber": "AS-FULL-001",
  "externalPolicyId": "ext-as-full-001",
  "importTimestamp": "2026-03-15T18:42:11.000Z",
  "correlationId": "c0a8012e-5f3a-4b91-9c2d-1e8f7a6b5c4d",
  "assetCount": 1,
  "participantCount": 1,
  "memberAssetCount": 0,
  "coverageCount": 1,
  "attributesCreated": 2,
  "errors": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`assetCount`|Integer|Count of asset records that are created.|Small, 68.0|68.0|
|`attributesCreated`|Integer|Count of attribute records that are created.|Small, 68.0|68.0|
|`correlationId`|String|Unique identifier attached to the request to track it across systems.|Small, 68.0|68.0|
|`coverageCount`|Integer|Count of coverage records that are created.|Small, 68.0|68.0|
|`effectiveCancellationDate`|String|Date when the policy cancellation is effective.|Small, 68.0|68.0|
|`error`|[Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-output.md)|Structured error details returned when the operation fails.|Small, 68.0|68.0|
|`errors`|String[]|List of errors that occurred during the processing of the API request.|Small, 68.0|68.0|
|`externalPolicyId`|String|ID of the policy in the external PAS.|Small, 68.0|68.0|
|`impactedPolicyVersions`|String[]|List of IDs of the policy versions that were canceled by the request.|Small, 68.0|68.0|
|`importTimestamp`|String|Date and time when the insurance policy was created by importing details from the external PAS.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|Small, 68.0|68.0|
|`memberAssetCount`|Integer|Count of member asset records that are created.|Small, 68.0|68.0|
|`participantCount`|Integer|Count of participant records that are created.|Small, 68.0|68.0|
|`policyId`|String|ID of the created insurance policy.|Small, 68.0|68.0|
|`policyNumber`|String|Number of the policy from the external PAS.|Small, 68.0|68.0|
|`sourceSystem`|String|Identifier of the external Policy Administration System (PAS) that's the source of this policy.|Small, 68.0|68.0|

