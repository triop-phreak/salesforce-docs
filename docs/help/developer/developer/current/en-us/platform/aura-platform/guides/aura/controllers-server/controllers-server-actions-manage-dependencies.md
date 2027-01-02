---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b46ee872e662b6a8336bf98cc504ff98f45357df5aea64c0a3f4c0290e612c91
title: Manage Synchronous Action Dependencies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-actions-manage-dependencies.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-manage-dependencies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa64487e244d5be2ccc1720d0cfec2767b4d9ee57031376f5cca35da004fc168
products:
  - Salesforce Platform
---

# Manage Synchronous Action Dependencies

When your code has dependencies that require a prior action to complete, don’t call the dependent actions until the earlier action completes. For example, render a dependent element conditionally, based on the result of the earlier action being available. Or call the dependent action from the earlier action’s callback function. This ensures that the dependent call isn’t made until after the earlier call completes.

## Hidden Dependencies in a Canvas Component

When a child component calls hidden lifecycle actions, timing errors can occur more frequently with dynamic boxcar optimization. For example, this Aura component uses the `fetchCanvasParameters` action to retrieve values from a server-side Apex controller in its `init` handler, and then passes the retrieved values as parameters to a child component.

```nolang
<!-- canvasExample.cmp -->
<aura:component controller="CanvasExampleController" >
    <aura:attribute name="canvasParameters" type="Map"/>
    <aura:handler name="init" value="{!this}"
          action="{!c.fetchCanvasParameters}"/>

    <force:canvasApp developerName="{!v.AppName}" scrolling="auto" 
           width="100%" height="100%" title="{!v.title}" 
           parameters="{!v.canvasParameters}" />
</aura:component>
```

**note:** The component helper and server-side Apex controller aren’t relevant to understanding this issue, and don’t require changes. They are included after the explanation and fix, for completeness.

Behind the scenes, the child `<force:canvasApp>` component calls its own lifecycle action `getCanvasAppData` to retrieve the Canvas app’s metadata. The order of these two action calls—`fetchCanvasParameters` and `getCanvasAppData`—isn’t obvious because the call to `getCanvasAppData` is implicit. More importantly, the order in which they return isn’t guaranteed. With standard boxcar grouping, both calls were *usually* grouped together in the same boxcar, which *usually* ensured that they completed in the correct order.

With dynamic boxcar optimization, the framework has more flexibility in how it groups actions into boxcars, using more XHR slots to send actions separately to avoid bottlenecks. It's much more likely that the two actions are sent in different boxcars. The use of separate boxcars greatly increases the possibility that the `<force:canvasApp>` component is instantiated and makes another call in another boxcar before the component parameters are returned in the parent component’s `init` handler. As you can imagine, this change in sequence can cause any number of problems.

**important:** **This behavior of the framework is intentional**. Even with standard boxcar grouping, it was always possible for the original code to have timing problems because of its dependency on sequential action in an asynchronous framework. Boxcar grouping behavior is an implementation detail, and the behavior changes with dynamic boxcar optimization. Design your components and apps to avoid synchronous dependencies because synchronous behavior isn’t guaranteed by the framework, regardless of boxcar implementation.

## Conditionally Render the \<force:canvasApp> Component 

The simplest and easiest way to resolve this issue is to conditionally render the `<force:canvasApp>` component only if the initial response values are available, that is, after the `fetchCanvasParameters` action has completed.

```nolang
<!--  canvasExampleFixed.cmp -->
<aura:component controller="CanvasExampleController" >
    <aura:attribute name="canvasParameters" type="Map"/>
    <aura:handler name="init" value="{!this}"
          action="{!c.fetchCanvasParameters}"/>

     <aura:if isTrue="{!v.canvasParameters}">
        <force:canvasApp developerName="{!v.AppName}" scrolling="auto" 
           width="100%" height="100%" title="{!v.title}" 
           parameters="{!v.canvasParameters}" />
     </aura:if>

</aura:component>
```

By wrapping the child `<force:canvasApp>` component in an `<aura:if>` block, the creation of the `<force:canvasApp>` component is deferred until after the call to the `fetchCanvasParameters` action completes.

For completeness, here’s the Aura component helper, which contains the `fetchCanvasParameters` action, and the server-side Apex controller method that returns the Canvas app parameters that the child `<force:canvasApp>` component can use.

```nolang
# canvasExampleHelper.js
({
    fetchCanvasParameters : function(component, event, helper) {
        var action = component.get("c.getCanvasParameters");
        action.setCallback(this, function(response) {
            var state = response.getState();
            if (state === "SUCCESS") {
                component.set("v.canvasParameters",
                    response.getReturnValue());
            }
        });
        $A.enqueueAction(action);
    }
})
```

```nolang
# CanvasExampleController.apex
public with sharing class CanvasExampleController {
    @AuraEnabled
    public static Map<String, Object> getCanvasParameters() {
        // Example: return some parameters
        Map<String, Object> params = new Map<String, Object>();
        params.put('param1', 'value1');
        params.put('param2', 123);
        return params;
    }
}
```

**See Also**  


-   [Boxcar Grouping and Optimization](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-boxcar-dynamic.md)

