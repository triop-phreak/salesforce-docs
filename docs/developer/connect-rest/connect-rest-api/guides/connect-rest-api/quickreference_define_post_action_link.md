---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42b74e818c85d94b6f92680dfe0fe30709a404db9955051e877bd96e97cf4377
title: "Example: Define Action Links and Post with a Feed Element"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/quickreference_define_post_action_link.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickreference_define_post_action_link.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f63a4122bc93bb31add3f6f02769080460993f61ce71b44f13d1a620fb11851d
products:
  - Salesforce Platform
---

# Example: Define Action Links and Post with a Feed Element

This example defines an action link group, associates the action link group with a feed element, and posts the feed element.

## Step 1: Define the Action Link Group

Just like radio buttons, action links must be nested in a group. Action links within a group share the properties of the group and are mutually exclusive (you can click only one action link within a group). Even if you define only one action link, it must be part of an action link group.

Think of an action link as a button on a feed item. Like a button, an action link includes a label (`labelKey`). An action link definition also includes other properties like a URL (`actionUrl`), an HTTP method (`method`), and an optional request body (`requestBody`) and HTTP headers (`headers`).

When a user clicks this action link, an HTTP POST request is made to a Connect REST API resource, which posts a feed item to Chatter. The `requestBody` property holds the request body for the `actionUrl` resource, including the text of the new feed item. In this example, the new feed item includes only text, but it could include other capabilities such as a file attachment, a poll, or even action links.

### Resource

[`/connect/action-link-group-definitions`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources)

### HTTP method

POST

### Request body

Action Link Group Definition Input

This request body includes an `actionLinks` property that holds a collection of Action Link Definition Input request bodies. This example has one action link.

### Request body example

```
POST /services/data/v69.0/connect/action-link-group-definitions
{
   "executionsAllowed":"OncePerUser",
   "expirationDate":"2015-05-20T19:32:10+0000",
   "category":"Primary",
   "actionLinks":[
      {
         "actionType":"Api",
         "actionUrl":"/services/data/v69.0/chatter/feed-elements",
         "labelKey":"Post",
         "method":"HttpPost",
         "requiresConfirmation":"false",
         "requestBody":"{\"subjectId\": \"me\",\"feedElementType\": \"FeedItem\",\"body\":
{\"messageSegments\": [{\"type\": \"Text\",\"text\": \"This post was created via an API action link.\"}]}}",
         "headers":[
            {
               "name":"Content-Type",
               "value":"application/json"
            },
            {
               "name":"Authorization",
               "value":"OAuth 00DD00000007WNP!ARsAQHhIdgwbihG7e8ga"
            }
         ]
      }
   ]
}
```

### Request example using cURL

To use [cURL](http://curl.haxx.se/) to make the request, enter the following and substitute your Developer Edition instance name, and OAuth information.

```
curl -H "X-PrettyPrint: 1" -H "Content-Type: application/json"
-d '{ "executionsAllowed":"OncePerUser", "expirationDate":"2015-09-20T19:32:10+0000", "category":"Primary",
"actionLinks":[ { "actionType":"Api", "actionUrl":"/services/data/v69.0/chatter/feed-elements",
"groupDefault":"true", "labelKey":"Post", "method":"HttpPost", "requiresConfirmation":"true",
"requestBody":"{\"subjectId\": \"me\",\"feedElementType\": \"FeedItem\",\"body\":
{\"messageSegments\": [{\"type\": \"Text\",\"text\": \"This is a test post created via an API action link.\"}]}}",
"headers":[ { "name":"Content-Type", "value":"application/json" }, { "name":"Authorization", "value":"OAuth 00DD00000007WNP!ARsAQHhIdgwbihG7e8ga" }] }] }'
-X POST "https://{instanceName}/services/data/v69.0/connect/action-link-group-definitions"
-H 'Authorization: OAuth 00DRR0000000N0g!RWaPj94O6yOD.lfjB9LqMk' --insecure
```

### Response body

Action Link Group Definition

## Step 2: Associate the Action Link Group with a Feed Item and Post It

You can associate up to 10 action link groups with a feed element.

### Resource

[`/chatter/feed-elements`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feed-Elements-Resources)

### HTTP method

POST

### Request body

Feed Item Input

This Feed Item Input request body includes a `body` property that is a Message Body Input request body. In this example, the Message Body Input request body includes a `messageSegments` property that has one Message Segment Input: Text request body.

This Feed Item Input request body also includes a `capabilities` property that is a Feed Element Capabilities Input request body. In this example, the Feed Element Capabilities Input includes an `associatedActions` property that is a Associated Actions Capability Input request body.

### Request body example

Grab the action link group ID from the `id` property of the Action Link Group Definition response from step 1.

```
POST /services/data/v69.0/chatter/feed-elements

{
  "body": {
    "messageSegments": [
      {
        "type": "Text",
        "text": "Click to post a feed item."
       }
    ]
    },
  "subjectId": "me",
  "feedElementType": "feedItem",
  "capabilities": {
    "associatedActions": {
      "actionLinkGroupIds": ["0AgRR0000004CTr0AM"]
    }
  }
}
```

### Request example using cURL

To use [cURL](http://curl.haxx.se/) to make the request, enter the following and substitute the action link group ID returned in step 1, your Developer Edition instance name, and your OAuth information.

```
curl -H "X-PrettyPrint: 1" -H "Content-Type: application/json" -d '{ "body": { "messageSegments":
[ { "type": "Text", "text": "Click to post a feed item." } ] }, "subjectId": "me", "feedElementType": "feedItem", "capabilities":
{ "associatedActions": { "actionLinkGroupIds": ["0AgRR0000004CTr0AM"] } } }'
-X POST "https://{instanceName}/services/data/v69.0/chatter/feed-elements"
-H 'Authorization: OAuth OOARoAQETAKEIddnMWXh462dprYAgRWaPj94O6yOD' --insecure
```

### Response body

Feed Item

## See Also

- [_Salesforce Help_: Action Link Templates](https://help.salesforce.com/s/articleView?id=platform.action_link_group_template.htm&type=5)
- [Action Link Group Definitions](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Action-Links-Resources)
- [Feed Elements, Post and Search](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feed-Elements-Resources)
