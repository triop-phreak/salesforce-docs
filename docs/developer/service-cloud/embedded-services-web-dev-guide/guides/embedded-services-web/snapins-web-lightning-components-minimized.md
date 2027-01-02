---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a5412ecd0357a8c4ea76d7b3edabd8b30d6e95c6f27958bceb860e912904924
title: Customize the Minimized Embedded Service UI with Aura Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-lightning-components-minimized.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-lightning-components-minimized.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12f17a553a2476c78ef776ed57954827535d3813a58f5d3964fe377fb551910c
products:
  - Service Cloud
---



# Customize the Minimized Embedded Service UI with Aura Components

Customize the user interface for the embedded component when it’s minimized on your web page using a custom Aura component.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


Before you start, make sure that you have an Embedded Service deployment already set up. Next, go to the Developer Console and click **File** | **New** | **Lightning Component**. Enter a name and description for your component and click **Submit**.

1.  Implement the minimized interface.

    Change the opening aura component tag to:

    ```javascript
    <aura:component implements="lightningsnapin:minimizedUI">
    ```

    This code implements the `lightningsnapin:minimizedUI` interface, which makes the component available to select as your minimized component from Embedded Service Setup.

2.  Create the minimized API component.

    ```javascript
    <lightningsnapin:minimizedAPI aura:id="minimizedAPI"/>
    ```

    This code provides an API that you can use to customize the user interface for the minimized component.

3.  Add an initialize aura handler.

    This action gets called when the component is initialized.

    ```javascript
    <aura:handler name="init" value="{!this}" action="{!c.onInit}" />
    ```

4.  Add your markup.

    Create your buttons, images, validation, or whatever else you want to create. You have full control over the layout using the fields you specified in Embedded Service Setup.

    Make sure to add a maximize container action so your customers can open the embedded component. We recommend you add the following as a click handler on a button, for example.

    ```javascript
    <button onclick=”{!c.handleMaximize}”>
        {!v.message}
    </button>
    
    ```

5.  Add an initialize action in your component controller.

    ```javascript
    /**
     * On initialization of this component, register the generic event handler for all the minimized events..
     * 
     * @param cmp - The component for this state.
     * @param evt - The Aura event.
     * @param hlp - The helper for this state.
     */
    onInit: function(cmp, evt, hlp) {
       cmp.find(“minimizedAPI”).registerEventHandler(hlp.minimizedEventHandler.bind(hlp, cmp));
    },
    ```

6.  Add a handler for maximizing chat from the minimized component.

    Add a click handler to a button element. The customer uses this button to maximize chat.

    ```javascript
    /**
     * Function to handle maximizing the chat.
     *
     * @param cmp - The component for this state
     * @param evt - The Aura event.
     * @param hlp - The helper for this state.
     */
    handleMaximize: function(cmp, evt, hlp) {
        cmp.find(“minimizedAPI”).maximize();
    },
    ```

7.  Add a minimized event generic handler to your helper.

    ```javascript
    /**
     * Function to handle maximizing the chat.Function to start a chat request (by accessing the chat API component)
     *
     * @param cmp - The component for this state
     * @param eventName - The name of the event fired.
     * @param eventData - The data associated with the event fired.
     */
    minimizedEventHandler: function(cmp, eventName, eventData) {
        switch(eventName) {
            case “prechatState”:
                cmp.set(“v.message”, “Chat with an Expert!”);
                Break;
            // Handle other events here!
            default:
                cmp.set(“v.message”, eventData.label);
        }
    }
    
    ```

8.  Save your component and select it from Embedded Service Setup.

    After you save your component, go to Embedded Service Setup and navigate to your chat settings. Your component should be available to select as a custom component for the minimized embedded component.


-   **[Events for the Minimized Chat Window](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-minimized-events.md)**  


    Use the following events in `eventHandlerFunction` in your minimized Embedded Service Aura component.


**See Also**  


-   [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm)

