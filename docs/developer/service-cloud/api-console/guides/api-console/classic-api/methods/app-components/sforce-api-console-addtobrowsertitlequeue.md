---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6056ba2fddb0641e4205292e6fb9cfd5f6d065bcfa30abaf1d7a6dd763aeb984
title: addToBrowserTitleQueue()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-addtobrowsertitlequeue.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-addtobrowsertitlequeue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08363dad44d896a4180be4de7379c4b2abc51425e9f35265189c333d143f4058
products:
  - Service Cloud
---

# addToBrowserTitleQueue()

Adds a browser tab title to a list of titles, which rotates every three seconds. This method is only available in API version 28.0 or later.

## Syntax

```javascript
sforce.console.addToBrowserTitleQueue( title:String, callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`title`|string|Browser tab title that is displayed.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <A HREF="#" onClick="testAddToBrowserTitleQueue();return false">
            Click here to enqueue a browser title</A>

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
                 function testAddToBrowserTitleQueue() {
             var title = 'TestTitle';
          sforce.console.addToBrowserTitleQueue(title);
          }
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|If `true`, the title was successfully added to the browser title queue. If `false`, the title wasn’t added to the browser title queue.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

