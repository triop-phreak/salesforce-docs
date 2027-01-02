---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7e3589a972bd1b57afd19396b1448562956e4062a0c98ccf5af7aaa072457ee
title: Aura Component Continuations Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/apex/apex-continuations-aura-example.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations-aura-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ec15ec020f502f90c3a3c7611b9dc2de4635ea123efe5bab70e229c7355f727
products:
  - Salesforce Platform
---

# Aura Component Continuations Example

Here’s the markup for a component with a button that starts the process of calling a continuation.

The component is wired to the Apex class that uses a continuation by setting the controller attribute in the `<aura:component>` tag.

```html
<aura:component controller="SampleContinuationClass">
    <lightning:button label="Call Continuation" onclick="{!c.callContinuation}"/>
</aura:component>
```

Here’s the component’s JavaScript controller. The code calls the `startRequest` Apex method that uses a `Continuation` object. The `response.getReturnValue()` value for a successful response in the JavScript controller corresponds to the value returned by the Apex callback method defined in the `Continuation` object.

```javascript
({
    callContinuation : function(cmp) {
        var action = cmp.get("c.startRequest");
        action.setCallback(this, function(response) {
            var state = response.getState();
            if (state === "SUCCESS") {
                console.log("From server: "
                  + response.getReturnValue()
                  + '\n' + JSON.stringify(response.getReturnValue()));
            }
            else if (state === "INCOMPLETE") {
                alert("Continuation action is INCOMPLETE");
            }
            else if (state === "ERROR") {
                var errors = response.getError();
                if (errors) {
                    if (errors[0] && errors[0].message) {
                        console.log("Error message: " +
                                 errors[0].message);
                    }
                } else {
                    console.log("Unknown error");
                }
            }
        });
        // Enqueue action that returns a continuation
        $A.enqueueAction(action);
    }
})
```

This JavaScript controller code is similar to any other component that calls an Apex method.

**See Also**  


-   [Make Long-Running Callouts with Continuations](https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations.md)

