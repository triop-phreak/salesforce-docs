---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4afcac15bce3fb48ae9fc7ddacfe8bec80fd98b2a185b28f84235c21f3d85b4d
title: Get Conversation Intelligence Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-get-conversation-intelligence.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-get-conversation-intelligence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3be1f2f3025c9a9512db24d01815f17162e86b7de5a725c39185b44e172ca511
products:
  - Salesforce Platform
---

# Get Conversation Intelligence Action

Gets intelligence information about a voice or video call, including any insights and a conversation summary.

This action is available in API version 65.0 and later.

On invocation, this action gets a list of insights related to a call, and a call summary if one is available.

The user calling the action must have access to the related voice or video call records.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/getConversationIntelligence`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|string|Required. The ID of the related voice or video call record to answer a question for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`conversationInsights`|Apex collection|The list of insights related to the content of the call as a whole, such as generative conversation insights.|
|`conversationIntelligence`|Apex|Other intelligence information related to the call, including a summary of the call if one was generated.|
|`momentInsights`|Apex collection|The list of insights related to conversation moments, such as pricing insights or mentions of relevant keywords about products or competitors. The list is empty if no insights are found.|

## Usage

**Sample Input**

```apex
{
    "inputs": [
        {
            "recordId": "6qrAAC000000BGPYB2",
        }
    ]
}
```

**Sample Output**

```apex
{
    "conversationInsights": [],
    "conversationIntelligence": {
        "callSummary": "&lt;p&gt;&lt;strong&gt; Customer Impression&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;Sam, the customer, expressed a need for more features than their current service, Genius Solutions, offers. They appreciated the flexibility in adding licenses and were concerned about pricing due to a tight budget.&lt;/p&gt;&lt;p&gt;&lt;br&gt;&lt;/p&gt;&lt;p&gt;&lt;strong&gt; Call Summary&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;Sam, the customer, has been using Genius Solutions for several years but feels it lacks some features they need. They are exploring other options and are particularly interested in the flexibility of adding licenses, which is a significant pain point for them. Sam is also concerned about pricing and needs to stay within a budget of $1,600 per month. They are considering the intermediate subscription, which seems to fit their current needs. Sam plans to discuss the pricing and options with their partner, John, and their boss, who has significant influence over the decision. They are also interested in a demo of the intermediate subscription to prove the concept.&lt;/p&gt;&lt;p&gt;&lt;br&gt;&lt;/p&gt;&lt;p&gt;&lt;strong&gt; Next Steps&lt;/strong&gt;&lt;/p&gt;&lt;ol&gt;&lt;li&gt;Seller to put together a quote and email it to Sam.&lt;/li&gt;&lt;li&gt;Sam to discuss the quote with their partner, John, and their boss.&lt;/li&gt;&lt;li&gt;Schedule a demo of the intermediate subscription for next week.&lt;/li&gt;&lt;li&gt;Sam to confirm the best time for the demo with their team.&lt;/li&gt;&lt;/ol&gt;&lt;p&gt;&lt;br&gt;&lt;/p&gt;"
    },
    "momentInsights": [
        {
            "category": "Question",
            "insightTypeId": "00000000-0000-0000-0000-000000001010",
            "keyword": "Question",
            "momentTimes": [
                {
                    "action": null,
                    "endOffset": 39.18000030517578,
                    "entries": [
                        "Long you been with Solutions?"
                    ],
                    "isFollowup": false,
                    "mentionId": 0,
                    "momentOffset": 32.720001220703125,
                    "needsAttention": false,
                    "sequences": [
                        7
                    ],
                    "speakerId": "Speaker 2",
                    "speakerRole": null,
                    "startOffset": 27.719999313354492
                }
            ]
        }
    ]
}
```

For more information about this action, see [Flow Core Actions: Get Conversation Intelligence](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_get_conversation_intelligence.htm) and [Get Conversation Intelligence Invocable Action](https://help.salesforce.com/s/articleView?id=sales.ci_ia_get_conv_intel.htm) in Salesforce Help.

