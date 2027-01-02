---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b856eff8134608e83fd3b9463f0e61f5bd93e2c1f7fa660e8ccc49bb72d573c7
title: setSidebarVisible()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-setsidebarvisible.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setsidebarvisible.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d8f94ec94df1976c29ae8c0500d0b6d6268464a0e836c419934479334142226
products:
  - Service Cloud
---

# setSidebarVisible()

Shows or hides a console sidebar based on `tabId` and region. This method is available in API version 33.0 or later. This method isn’t supported in Lightning Console.

## Syntax

```javascript
sforce.console.setSidebarVisible( visible:Boolean, (optional)tabId:String, (optional)region:String, (optional)callback:Function)
```

## Arguments

| Name       | Type     | Description                                                                                                                                                                                                                                                                               |
| ---------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `visible`  | boolean  | `true` to show the sidebar or `false` to hide the sidebar.                                                                                                                                                                                                                                |
| `tabId`    | string   | The ID of the tab on which to show or hide the sidebar.                                                                                                                                                                                                                                   |
| `region`   | string   | The region on the console where the sidebar is located, such as left or right, top or bottom. Regions are represented as: <ul><li>`sforce.console.Region.LEFT`</li><li>`sforce.console.Region.RIGHT`</li><li>`sforce.console.Region.TOP`</li><li>`sforce.console.Region.BOTTOM`</li></ul> |
| `callback` | function | JavaScript method called upon completion of the method.                                                                                                                                                                                                                                   |

## Sample Code–Visualforce



```apex_page
<apex:page>
   <apex:includeScript value="/support/console/68.0/integration.js"/>
   <script type="text/javascript">

      var callback = function (result) {
         if (result.success) {
      alert('Congratulations!');
         }else {
      alert('something is wrong!');
         }
      };
         function setSidebarVisible() {
           sforce.console.setSidebarVisible(true,'scc-st-1',sforce.console.Region.LEFT,callback);
      }

   </script>
    <A HREF="#" onClick="setSidebarVisible(); return false">SetSidebarToExpand</A>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

| Name      | Type    | Description                                                  |
| --------- | ------- | ------------------------------------------------------------ |
| `success` | boolean | `true` if the method call was successful; `false` otherwise. |
