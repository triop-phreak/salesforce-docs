---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0eef85f83bee5a0a67ba9535ddb8ae20b64bf2a808e7aa0263fc56f00bcf9790
title: onObjectUpdate() for Salesforce Classic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-onobjectupdate.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-onobjectupdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e075da30bdcc0c8f7586563584ff6c5ca3fa60613d30d22a4c0157652d6bd438
products:
  - Service Cloud
---

# onObjectUpdate() for Salesforce Classic

## Usage

Registers a function to call when case fields, the feed, or related list data have changed on records that are displayed with a feed-based layout.

**note:** Use this method with Visualforce pages you want to use as custom publishers in Case Feed.

## Syntax

```javascript
sforce.interaction.entityFeed.onObjectUpdate(callback:function)
```

## Arguments

|Name|Type|Description|
|------|------|-------------|
|`callback`|function|JavaScript method executed when the API method call is completed.|


## Sample Code–JavaScript


```javascript
<apex:page standardController="Case">
    <apex:includeScript value="/support/api/26.0/interaction.js"/>
    <script type="text/javascript">
        var callback = function(response) {
            alert('Case was updated. Fields = ' + response.fieldsUpdated +
            ' Related lists = ' + response.relatedListsUpdated + ' Feed = ' + 
              response.feedUpdated);
        };
        //Invokes API method
        sforce.interaction.entityFeed.onObjectUpdate(callback);
    </script>    
</apex:page>
```

## Response

This method is asynchronous. The response is returned in an object passed to a callback method. The response object contains the following fields.

|Name|Type|Description|
|------|------|-------------|
|`fieldsUpdated`|boolean|`true` if one or more case fields were updated.|
|`relatedListsUpdated`|boolean|`true` if one or more case related lists were updated.|
|`feedUpdated`|boolean|`true` if the case feed was updated.|


