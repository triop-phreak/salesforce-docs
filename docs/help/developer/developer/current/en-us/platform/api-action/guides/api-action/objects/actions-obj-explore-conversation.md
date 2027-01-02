---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4077bf5861810301a124f6cc18abb2df7635a1d6083c90cbb9fa466a4ac3f95
title: Explore Conversation Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-explore-conversation.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-explore-conversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c97d84e949802638d6c5ab7943193dda359250a417faaf58e007d699c78e7db7
products:
  - Salesforce Platform
---

# Explore Conversation Actions

Answer a user's questions about a voice or video call based on the contents of the call transcript.

This action is available in API version 60.0 and later.

On invocation, this action takes a natural language question about a voice or video call and uses an LLM to return an answer in rich text based on the call transcript.

Typical use cases include:

-   Answering questions about call sentiment
-   Determining whether a deal is likely to close based on a call transcript
-   Identifying customer blockers or challenges in a call

The user calling the action must have the Einstein Sales Call Explorer permission set and Read access to the voice or video call. This action does not respect flows that try to override this privilege, so flows in the system context still need to use a user with Read access to the call.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/exploreConversation`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|string|Required. The ID of the related voice or video call record to answer a question for.|
|`question`|string|Required. The question asked about the voice or video call.|
|`promptVersion`|string|The prompt used when answering a voice or video call.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`answer`|string|The answer to the call question in rich text format.|
|`type`|string|The format of the answer, such as rich text.|
|`responseId`|string|The response ID from the LLM, used for gathering feedback data.|
|`requestId`|string|The request ID from the LLM, used for gathering feedback data.|

## Usage

**Sample Input**

```apex
{
  "inputs": [{
      "recordId":"0LQSG000000gNTF4A2",
      "question":"What is the call about?"
  }]
}
```

**Sample Output**

```apex
[
  {
    "actionName":"exploreConversation",
    "errors":null,
    "invocationId":null,
    "isSuccess":true,
    "outcome":null,
    "outputValues":{
 "answer":"The call is about discussing the next steps for moving forward with an intermediate subscription for 25 user licenses. The salesperson, Sam Rhodes, is trying to coordinate with Jon Amos and Dale to finalize the purchase, considering the possibility of upgrading to an Advanced subscription if the budget allows.",
"requestId":"chatcmpl-BCxbhgFVv2CwHZVsAHYYX1PHfNwRc",
"type":"richtext",
"responseId":"dee515cc-4493-4bfe-a3ec-be07d993f020"
    }
  "sortOrder":-1,
  "version":1
  }
]

```

For more information about this action, see [Flow Core Actions: Explore Conversation](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_explore_conversation.htm) and [Explore Conversation Invocable Action](https://help.salesforce.com/s/articleView?id=sales.ci_ia_explore_conv.htm) in Salesforce Help.

