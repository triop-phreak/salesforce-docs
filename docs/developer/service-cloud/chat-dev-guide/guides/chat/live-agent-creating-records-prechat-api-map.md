---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8163afefcdabb4257f2f28e91ed7543a12fc7715a07b5724b0cc5347776c3be
title: findOrCreate.map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat-api-map.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba8f54915895ae9565a514432e82f399b00b8600ae11b64e40d82ef4561ea8bf
products:
  - Service Cloud
---

# findOrCreate.map

Use the `findOrCreate.map` method to search for or create records that contain specific customer details.

## Usage

Searches for or creates records that contain the customer data that’s specified in the pre-chat form that the customer completes. This method maps the value of the custom details to the fields on the specified record in the Salesforce console.

You can call the `findOrCreate.map` method as many times as necessary to find the appropriate records. You can list multiple fields and their corresponding details to map the detail values to the appropriate fields within the record.

Available in API versions 29.0 and later.

## Syntax

<code>&lt;input type= "hidden" name= "liveagent.prechat.findorcreate.map: <strong>String</strong> entityName" value= "<strong>String</strong> fieldName, <strong>String</strong> detailName;" /&gt;</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`entityName`|String|The type of record to search for or create when an agent accepts a chat with a customer, for example, a contact record|Available in API versions 29.0 and later.|
|`fieldName`|String|The name of the field in the record `EntityName` to which to map the corresponding custom detail `value`|Available in API versions 29.0 and later.|
|`detailName`|String|The value of the custom detail to map to the corresponding field `fieldName`|Available in API versions 29.0 and later.|

-   **[findOrCreate.map.doFind](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-dofind.md)**  


    Use the findOrCreate.map.doFind method to specify which fields to search against existing customer records when a customer completes a pre-chat form.

-   **[findOrCreate.map.isExactMatch](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-isexactmatch.md)**  


    Use the findOrCreate.map.isExactMatch method to specify whether a field value must exactly match the field value in an existing record when you conduct a search with the findOrCreate.map method.

-   **[findOrCreate.map.doCreate](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-docreate.md)**  


    Use the findOrCreate.map.doCreate method to specify which fields in findOrCreate.map method to use to create a new record if an existing record isn’t found.


