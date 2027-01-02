---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f08282f33b05fe0aee6bd7278563082b5b19d187f30bc0bbc274b8ceefbd1556
title: onCallLogSaved()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-oncalllogsaved.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncalllogsaved.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cfe651c7f9a49b385adad6127b2699236bee30207e26603ec938bf3b9aef5d4
products:
  - Service Cloud
---

# onCallLogSaved()

Registers a function that is fired when an interaction log saves a call log. Use to get information or send information between an interaction log and a custom console component. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.cti.onCallLogSaved( eventHandler:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|For a standard interaction log, `eventHandler` is a function that is executed when a call log is saved. For a custom interaction log, `eventHandler` is a function that is executed when the `fireOnCallLogSaved` API is called in your Visualforce page.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        var callback = function (result) {
            alert('Call Log was saved! Object Id saved is : ' + result.id);
        };

        sforce.console.cti.onCallLogSaved(callback);

  </script>
    <p>Registered onCallLogSaved listener...</p>
</apex:page>

```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|Call log object ID that was saved.|

