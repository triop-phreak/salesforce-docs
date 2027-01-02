---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f1a84277008a1657cfc88806d10e5a4b21b56559ffb6177d59bf58c9656e6da
title: Cancel Agent Engagement Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-cancel-agent-engagement.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-cancel-agent-engagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5456c9b46c96db5a4b10aeedffd3e07fd0b1f11fe0d9ac98897c334d304d664e
products:
  - Salesforce Platform
---

# Cancel Agent Engagement Action

Cancels an agent's engagement with a specified target.

To cancel an agent engagement, the user needs the Manage Customer Engagement Agent or Use Customer Engagement Agent user permission and a Buyer Engagement Agent license.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v66.0/actions/standard/cancelAgentEngagement`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input               | Type   | Description                                                     |
| ------------------- | ------ | --------------------------------------------------------------- |
| `agentDefinitionId` | string | Required. The ID of the agent whose engagement to cancel.       |
| `targetId`          | string | Required. The ID of the target record to remove from the agent. |

## Outputs

| Output         | Type   | Description                                                                   |
| -------------- | ------ | ----------------------------------------------------------------------------- |
| `errorMessage` | string | The error message returned when the action can't cancel the agent engagement. |

## Usage

**Sample Input**

```apex
{
    "inputs": [
        {
            "targetId": "00QQZ000005GNYr2AO",
            "agentDefinitionId": "0Xxfi7000002q5lCAA"
        }
    ]
}
```

**Sample Response (Success)**

```apex
{
    "errorMessage": null
}
```

**Sample Response (Failure)**

```apex
{
    "errorMessage": "Error Message"
}
```
