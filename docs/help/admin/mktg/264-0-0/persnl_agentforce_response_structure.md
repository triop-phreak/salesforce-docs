---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 480c564213260ac3c090a47fb6396df52e3dde16604e2657887657d8f4ceb438
title: Response Structure for Adaptive Web Agent Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_response_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_response_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d8bda9471a56f6731159106dc61178fed465d76e321ec8526475d7d92ca4ab1
description: Configure prompt templates to return a structured JSON response that renders rich content in the Adaptive Web Agent Component (AWAC).
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Response Structure for Adaptive Web Agent Component

Configure prompt templates to return a structured JSON response that renders rich content in the Adaptive Web Agent Component (AWAC).

Include these fields in the response payload to define the message text, personalization data, and visual templates.

  
| Field | Type | Purpose |
| --- | --- | --- |
| `text` | string | Message displayed in the chat window. |
| `curation` | array | Personalization data for the content zone. |
| `template` | array | Template name(s) for rendering content. |
| `options` | array | Quick-action buttons in the chat window. |

## Example - Full Response

Use the complete response structure to trigger personalization recommendations and define the output format directly.

```
{
  "text": "Here are some boots for you",
  "curation": [
    {
      "personalizations": [
        {
          "personalizationPointName": "Generic_Boots_Recs",
          "data": [
            {
              "ssot__Name__c": "NTO Chukka",
              "UnitPrice__c": "160.0",
              "ImageURL__c": "https://example.com/image.jpg"
            }
          ],
          "attributes": {
            "IntroductionText": "Recommended For You"
          }
        }
      ]
    }
  ],
  "template": [
    {
      "name": "ProductRecommendations"
    }
  ],
  "options": [
    { "name": "Show me hiking gear" },
    { "name": "What about jackets?" }
  ]
}
```

## Example - Minimal Response

Return a minimal structure containing only the personalization point name for lightweight responses. The client-side template then retrieves the detailed data.

```
{
  "text": "Here are some boot recommendations",
  "curation": [
    {
      "personalizations": [
        {
          "personalizationPointName": "Generic_Boots_Recs"
        }
      ]
    }
  ],
  "template": [
    {
      "name": "ProductRecommendations"
    }
  ]
}
```

#### See Also

- [Set Up the Adaptive Web Agent Component](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_awac_setup.htm&release=264.0.0&type=5 "Now that your Salesforce Agent, Data 360, and Enhanced Chat Configuration are in place, you’re ready to implement the Adaptive Web Agent Component (AWAC). This component enables you to pair conversational AI responses with dynamic content zones on your website. By using custom React templates, you can create personalized experiences that display rich content alongside the agent's chat window.")