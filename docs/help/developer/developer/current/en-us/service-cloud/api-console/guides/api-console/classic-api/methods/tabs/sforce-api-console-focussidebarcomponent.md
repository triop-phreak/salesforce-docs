---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4bb53e7db9682927451d2bbcbe0db3ea006874ff2d57733f25d3ecbd9fc28c9
title: focusSidebarComponent()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-focussidebarcomponent.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focussidebarcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07a467badca9a30c256eb3b49c1909f9ddc5b441cdda69d1e3e5a130cb7de2b5
products:
  - Service Cloud
---

# focusSidebarComponent()

Focuses the browser on a sidebar component. Use this method to focus on a component with the tab or accordion sidebar style.

## Syntax

```javascript
sforce.console.focusSidebarComponent(componentInfo:string (optional)tabId:string, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`componentInfo`|string|The JSON object that represents the component to focus on. This argument must include one of the following forms: Unambiguous types: <ul><li>`{componentType: 'CASE_EXPERT_WIDGET' }`</li><li>`{componentType: 'FILES_WIDGET' }`</li><li>`{componentType: 'HIGHLIGHTS_PANEL' }`</li><li>`{componentType: 'KNOWLEDGE_ONE'}`</li><li>`{componentType: 'MILESTONE_WIDGET' }`</li><li>`{componentType: 'TOPICS_WIDGET' }`</li><li>`{componentType: 'VISUALFORCE' }`</li></ul> Types that require additional parameters: <ul><li>`{componentType: 'CANVAS', canvasAppId: '09Hxx0000000001'}`</li><li>`{componentType: 'RELATED_LIST', listName: 'Solution'}`</li><li>`{componentType: 'LOOKUP', fieldName: 'Account'}`</li><li>`{componentType: 'VISUALFORCE', pageName: 'VF1'}`</li></ul>|
|`tabId`|string|The ID of the tab on which to focus the browser.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        var callback = function (result) {} 
            if(result.success){
            alert('Congratulations!');
        }else{
            alert('Something is wrong!');
        }
    };
        function focusKnowledgeComponent() { 
            sforce.console.focusSidebarComponent(JSON.stringify({componentType:
            'KNOWLEDGE_ONE'}),"scc-st-2", callback);
        }
    </script>
    <A HREF="#" onClick="focusSidebarComponent(); return false">Focus Knowledge Component</A>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if focusing the sidebar component was successful; `false` otherwise.|

