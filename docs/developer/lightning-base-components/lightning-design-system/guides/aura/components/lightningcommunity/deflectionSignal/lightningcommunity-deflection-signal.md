---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7e32c376e0e7d6d3c0403186fefef166bd4d5a14b4dc3789fc79de87e7a0afa
title: Deflection Signal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightningcommunity/deflectionSignal/lightningcommunity-deflection-signal.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightningcommunity-deflection-signal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2891240362cce308af5df6d49e1cebee24fa9f07f4a17b3e24fa38c0d697955
products:
  - Salesforce Platform
---
# Deflection Signal

**`lightningcommunity:deflectionSignal`**

Indicates that a Experience Builder site user interacts with a deflection item (an item determined to be responsible for a case deflection). Reports can then be created on supported signal types.

**For Use In**

Experience Builder Sites


**Develop**


The `lightningcommunity:deflectionSignal` event is fired whenever a site user interacts with a deflection item. Reports can then be created on supported signal types.

Custom Aura components can listen to this system event and handle it as required, for example, to kickstart another process if the user did not find an article helpful.

```xml
<aura:component implements="forceCommunity:availableForAllPageTypes">
    <aura:attribute name="message" type="String" required="false"/>
    <aura:handler event="lightningcommunity:deflectionSignal" action="{!c.handleSignal}"/>
    <lightning:formattedText value="{!v.message}"/>
</aura:component>
```

This client-side controller example handles the system event and checks for an interaction where the user did not find the deflection item helpful.

```javascript
/** Client-Side Controller **/
({
  handleSignal: function (component, event, helper) {
    var signal = event.getParams() || {},
      sourceType = signal.sourceType,
      payload = signal.payload;
    // Process case create deflection signals
    if (sourceType && sourceType === "caseCreateDeflectionModal") {
      if (payload && payload.deflectionAnswer === "NO") {
        component.set("v.message", "Sorry you didn't find that helpful.");
      }
      if (payload && payload.caseCreated === true) {
        component.set(
          "v.message",
          "We apologize for the inconvenience. We'll get in touch with you shortly about your case."
        );
      }
    }
  },
});
```

## Usage Considerations

A `lightningcommunity:deflectionSignal` event is fired when a user is going through a process to solve an issue, and then interacts with a deflection item that could potentially resolve their issue early. For example, a `lightningcommunity:deflectionSignal` event is fired by the Case Deflection component with information about the user’s interaction with a helpful Article.

Generally, a deflection has two parts:

- the source: some process or record the user starts on, such as the case create form
- the destination: a deflection item that the user then interacts with, such as a useful article
  The `sourceType` determines how the event gets processed. Only events with a supported `sourceType` are processed for Custom Report Types. Currently, the only supported value for `sourceType` is `caseCreateDeflectionModal`.

The content of the `payload` attribute depends on the type of signal used.

This event is handled by the one.app container. It’s supported in Aura-based Experience Builder sites.

For more information about this event, see the [Experience Cloud Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_using_deflection_framework.htm).



**Specifications**

## Attributes

| Name                            | Description                                                                                                                                                                                                                                                                       | Type    | Default | Required                                     |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------- | -------------------------------------------- |
| `callback`                      | Callback function invoked after signal is received and processed. Only called if `shouldSubmitSourceTypeSignals=true`.                                                                                                                                                            | object  |         |                                              |
| `destination`                   | The ID of the deflection item.                                                                                                                                                                                                                                                    | string  |         |                                              |
| `destinationType`               | Object type of the deflection item.                                                                                                                                                                                                                                               | string  |         |                                              |
| `payload`                       | Additional information about the deflection signal. The content of the payload depends on the sourceType.                                                                                                                                                                         | object  |         |                                              |
| `shouldSubmitSourceTypeSignals` | Once an event is fired with `shouldSubmitSourceTypeSignals=true`, all signals of that `sourceType` are submitted to the server in a single batch to be processed. This should always be true unless signals are logically dependent on each other and must be processed together. | boolean | true    |                                              |
| `source`                        | The unique identifier of how the user arrived at the deflection item                                                                                                                                                                                                              | string  |         |                                              |
| `sourceType`                    | Descriptor of where deflection occured. Only signals with supported types will get processed. `sourceType` is synonymous with signalAgent.                                                                                                                                        | string  |         | ![Yes](https://developer.salesforce.com/media/check.png) |


