---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b8984faa498e7a136758c285caf7b573336f5f79ad9f3f072ab8ac8981eb327
title: Assign Target to Agent Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-assign-target-to-agent.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-assign-target-to-agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46cecc888fc06f48765ce17a92db27e7b5659456010e106c0ae38eefb497107f
products:
  - Salesforce Platform
---

# Assign Target to Agent Action

Assigns a target to an agent for the specified channel and returns the ID of the flow run.

To assign a target to an agent, the user needs the Manage Customer Engagement Agent or Use Customer Engagement Agent user permission and a Buyer Engagement Agent license.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v66.0/actions/standard/assignTargetToAgent`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input               | Type   | Description                                                                         |
| ------------------- | ------ | ----------------------------------------------------------------------------------- |
| `agentDefinitionId` | string | Required. The ID of the agent to assign the target to.                              |
| `channelType`       | string | Optional. The channel to assign the target on. Valid values include Email and Text. |
| `targetId`          | string | Required. The ID of the target record to assign to an agent.                        |

## Outputs

| Output         | Type   | Description                                                                      |
| -------------- | ------ | -------------------------------------------------------------------------------- |
| `errorMessage` | string | The error message returned when the action can't assign the target to the agent. |
| `flowRunId`    | string | The ID of the flow run created to assign the target to the agent.                |

## Usage

**Sample Input**

```apex
{
    "inputs": [
        {
            "targetId": "00QQS0000046q3F2AQ",
            "agentDefinitionId": "0XxQS0000000Ax30AE",
            "channelType": "EMAIL"
        }
    ]
}
```

**Sample Response (Success)**

```apex
{
    "flowRunId": "0cC5g00000001XyZEAU",
    "errorMessage": null
}
```

**Sample Response (Failure)**

```apex
{
    "flowRunId": null,
    "errorMessage": "Error Message"
}
```
