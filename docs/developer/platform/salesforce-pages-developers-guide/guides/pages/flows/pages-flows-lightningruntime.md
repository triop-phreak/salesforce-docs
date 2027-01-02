---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a87802ed10ead01d5a68e8d7d492972119883d962c93455753a23b21d5c51e72
title: Render Lightning Runtime for Flows in a Visualforce Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/flows/pages-flows-lightningruntime.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-flows-lightningruntime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa17c8d7a69bd5ba9eebb986c9b64274acdce52b29ca1e565f55d6533cf44826
products:
  - Salesforce Platform
---

# Render Lightning Runtime for Flows in a Visualforce Page

By default, when you embed a flow in a Visualforce page, the flow renders in Classic runtime. Like its name suggests, Classic runtime looks and feels like regular Visualforce pages and the Salesforce Classic desktop experience. To render a flow in Lightning runtime, add the `lightning:flow` Aura component to your Visualforce page.

**important:** Lightning Components for Visualforce is based on Lightning Out (Beta), a powerful and flexible feature you can use to embed Aura and Lightning web components into almost any web page. When used with Visualforce, some of the details become simpler. For example, you don’t need to deal with authentication, and you don’t need to configure a Connected App.

In other ways, using Lightning Components for Visualforce is identical to using Lightning Out. See [Use Components Outside Salesforce with Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out.html) in the *Lightning Web Components Developer Guide*.

1.  Create a Lightning Out app that declares a dependency on the `lightning:flow` component. This app is globally accessible and extends `ltng:outApp`.

    Your Lightning Out app must exist in the same org as the Visualforce page.

2.  To add the Lightning Components for Visualforce JavaScript library to your Visualforce page, use the `<apex:includeLightning/>` component.

3.  In the Visualforce page, reference the dependency app by using the syntax `$Lightning.use("theNamespace:theAppName”, function() {});`

4.  Write a JavaScript function that creates the component on the page by using the syntax `$Lightning.createComponent(String type, Object attributes, String domLocator, function callback)`.



## Example

Here’s an example of a Lightning app named `lightningOutApp`.

```html
<aura:application access="global" extends="ltng:outApp" >
    <aura:dependency resource="lightning:flow"/>
</aura:application>
```

To render a pre-existing flow called `myFlowName` in Lightning runtime, add `lightningOutApp` to the Visualforce page. The `$Lightning.createComponent()` function creates the component and inserts it into a `div` element called `flowContainer`. The component passes in initial values for the flow and handles a change in the flow interview status using the `onstatuschange` event handler.

```yaml
<apex:page >
    <html>
        <head>
            <apex:includeLightning />
        </head>
        <body class="slds-scope" >
            <div id="flowContainer" />
            <script>
                var statusChange = function (event) {
                    if(event.getParam("status") === "FINISHED") {
                        // Control what happens when the interview finishes
                        var outputVariables = event.getParam("outputVariables");
                        var key;
                        for(key in outputVariables) {
                            if(outputVariables[key].name === "myOutput") {
                                // Do something with an output variable
                            }
                        }
                    }
                };
                $Lightning.use("c:lightningOutApp", function() {
                    // Create the flow component and set the onstatuschange attribute
                    $Lightning.createComponent("lightning:flow", {"onstatuschange":statusChange},
                        "flowContainer",
                        function (component) {
                            // Set the input variables
                            var inputVariables = [
                                {
                                    name : "myInput",
                                    type : "String",
                                    value : "Hello, world"
                                }
                            ];
                            // Start an interview in the flowContainer div and
                            // initialize the input variables
                            component.startFlow("myFlowName", inputVariables);
                        }
                    );
                });
            </script>
        </body>
    </html>
</apex:page>
```

**See Also**  


-   [*Lightning Aura Components Developer Guide*: Use Lightning Components in Visualforce Pages](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_visualforce.htm)
-   [*Lightning Aura Components Developer Guide*: Embed a Flow in a Custom Aura Component](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_flow_cmp.htm)
-   [*Component Library*: lightning:flow Component](https://developer.salesforce.com/docs/component-library/bundle/lightning:flow/documentation)

