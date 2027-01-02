---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10213a2dbb632d82312bb9ed53da4912f0e8d72ac4ecda18bfd0d57e6a20d4d1
title: removeFromBrowserTitleQueue()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-removefrombrowsertitlequeue.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-removefrombrowsertitlequeue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd9d0ebd3d599c46a20dfb81baeffb2b422d14fd81ec07c08ed2052c7c1a2ad2
products:
  - Service Cloud
---

# removeFromBrowserTitleQueue()

Removes a browser tab title from the list of titles, which rotates every three seconds. This method is only available in API version 28.0 or later.

## Syntax

```javascript
sforce.console.removeFromBrowserTitleQueue( title:String, callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`title`|string|Browser tab title to remove.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        <A HREF="#" onClick="testAddToBrowserTitleQueue();return false"> {
            Click here to enqueue a browser title</A>

        <A HREF="#" onClick="testRemoveFromBrowserTitleQueue();return false"> 
            Click here to remove browser title</A>

        var title = 'TestTitle';
        function testAddToBrowserTitleQueue() { 
            sforce.console.addToBrowserTitleQueue(title);
        }
        function testRemoveFromBrowserTitleQueue() { 
            sforce.console.removeFromBrowserTitleQueue(title);
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|If `true`, the title was successfully removed from the browser title queue. If `false`, the title wasn’t removed from the browser title queue.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

