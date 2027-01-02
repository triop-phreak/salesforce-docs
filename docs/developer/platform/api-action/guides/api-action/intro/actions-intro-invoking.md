---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54537ab60c05a06c7285da847bd8babaf116bdeea7f6f6369e8e85c24c32d9c6
title: Invoking Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/intro/actions-intro-invoking.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-intro-invoking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71fcce4617d2103842b9de5bbcb8a2c296d5a52c3767140be2defcba8c4e7cb4
products:
  - Salesforce Platform
---

# Invoking Actions

Most actions are invoked using the same JSON body format. The top-level JSON key name must be `inputs`.

**note:** Invoke Salesforce Order Management actions with the corresponding Connect REST API resources or Apex ConnectApi methods, not the standard endpoints.

The following example request shows two Chatter posts made with a single Post to Chatter action.

```nolang
POST /services/data/vXX.X/actions/standard/chatterPost

{ "inputs" :
  [
  {
    "subjectNameOrId" : "jsmith@salesforce.com",
    "type" : "user",
    "text" : "first chatter post!"
  },
  {
    "subjectNameOrId" : "hsmith@salesforce.com",
    "type" : "user",
    "text" : "second chatter post!"
  }
  ]
}
```

Here is the response.

```nolang
[ {
  "actionName" : "chatterPost",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : {
    "feedItemId" : "0D5D0000000kynqKBA"
  }
}, {
  "actionName" : "chatterPost",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : {
    "feedItemId" : "0D5D0000000kynrKBz"
  }
} ]
```

Standard actions return their name in `actionName`. The value of `actionName` varies for custom actions.

|Action|`actionName` value|
|------|------------------|
|Flow|The flow name|
|Apex|The class’s invocable method name|
|Quick action|`<object name>.<quick action name>` For a global quick action, there’s no `<object name>.` prefix.|
|Email alert|`<object name>.<email alert name>`|
|Exit Individuals from a Flow|The flow name|
|Send notification|The API name of the notification type|
|Generate Prompt Response|The API name of the prompt template|

**See Also**  


-   [*REST API Developer Guide* : Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable.htm)

