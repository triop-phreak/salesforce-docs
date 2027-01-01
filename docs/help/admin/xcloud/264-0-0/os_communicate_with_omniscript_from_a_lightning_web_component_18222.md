---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90e815d670530c80382a3ad7cd4926d9c6309417f843679956591dd3060fb91e
title: Communicate from Omniscript to a Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_communicate_with_omniscript_from_a_lightning_web_component_18222.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_communicate_with_omniscript_from_a_lightning_web_component_18222.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 224e989b79b801c13d4e0d32500fb09f5e6f1af75c78f6317df21d86fcce26df
description: Send data from Omniscript actions and steps to other Lightning web components using the Publish and Subscribe property.
products:
  - Omnistudio
release: "264"
---
# Communicate from Omniscript to a Lightning Web Component

Send data from Omniscript actions and steps to other Lightning web components using the Publish and Subscribe property.

Before you begin, review the documentation on using PubSub. See [Communicate Between Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.events_pubsub).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note The `pubsub` module doesn’t operate when the Standard Runtime is enabled. Work around this limitation by using `window post message` (wpm) or `session storage message` (ssm). For more information, see [Message with Window Post Messages and Session Storage Messages.](https://help.salesforce.com/s/articleView?id=xcloud.os_messaging_framework_11452.htm&language=en_US)

The Pub/Sub property enables Action and Step elements to send data in key-value pairs to other Lightning web components. Lightning web components must register the Omniscript component's event name and add code to handle the data sent from the event.

1. In an Omniscript action or step, in the Properties panel, under Messaging Framework, select **Pub/Sub**.
2. In the Key and Value fields, configure which data to pass to another Lightning web component.
    1. For Key, enter a name to store the value.
    2. For Value, enter data to pass to the Lightning web component. The field accepts merge syntax.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28123e94">
                      <p style="margin-bottom:0;">Action Example</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28123e100">
                      <p style="margin-bottom:0;">Step Example</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Action Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e94 ">
                      <p style="margin-bottom:0;">Pass data from the action's response in the Value field using merge
                        syntax. For example, to pass the response node
                        <kbd>"accountId"</kbd>, enter
                        <kbd>%accountId%</kbd> for the value.
                      </p>
                    </td>

                    <td data-label="Step Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e100 ">
                      <p style="margin-bottom:0;">Pass data from an element within the step using merge syntax. For
                        example, to pass a text element named <kbd>Text1</kbd>, enter
                        <kbd>%Text1%</kbd> for the value.
                      </p>
                    </td>

                  </tr>
                </tbody>
              </table>
3. Activate the Omniscript.
4. In an Lightning web component that receives data from the Action or Step, import the pubsub module.
    
    ```
    import pubsub from 'namespace/pubsub';
    ```
5. In the Lightning web component, register the pubsub event using this code without replacing anything. The even must register after the component renders.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28123e182">
                  <p style="margin-bottom:0;">Action pubsub Event</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28123e188">
                  <p style="margin-bottom:0;">Step pubsub Event</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Action pubsub Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e182 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>pubsub.register('omniscript_action', {
    data: this.handleOmniAction.bind(this),
});</code></pre>
                </td>

                <td data-label="Step pubsub Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e188 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>pubsub.register('omniscript_step', {
    data: this.handleOmniStepLoadData.bind(this),
});</code></pre>
                </td>

              </tr>
            </tbody>
          </table>
6. In the Lightning web component, create a pubsub event handler.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28123e236">
                  <p style="margin-bottom:0;">Action Event Handler Example</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28123e242">
                  <p style="margin-bottom:0;">Step Event Handler Example</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Action Event Handler Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e236 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>handleOmniAction(data) {
  // perform logic to handle the Action's response data
}</code></pre>
                </td>

                <td data-label="Step Event Handler Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e242 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>handleOmniStepLoadData(data) {
  // perform logic to handle the pubsub data from the Step
}</code></pre>
                </td>

              </tr>
            </tbody>
          </table>
7. (Optional) If different actions or steps require different logic, use a switch statement to describe how to handle the event. For information on switch statements, see[switch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28123e293">
                  <p style="margin-bottom:0;">Action Example</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28123e299">
                  <p style="margin-bottom:0;">Step Example</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Action Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e293 ">
                  <p>Access the action's Element Name using <code>data.name</code>.</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>handleOmniAction(data) {
  switch(data.name) {
    case 'SomeNameForAction':
      this.handleSomeNameForAction(data);
      break;
    case 'SomeNameForAction2':
      this.handleSomeNameForAction2(data);
      break;
    default:
      // handle default case
  }
}

handleSomeNameForAction(data) {
    // perform some logic specific to SomeNameForAction action
    // that has element name = "SomeNameForAction"
}

handleSomeNameForAction2(data) {
    // perform some logic specific to SomeNameForAction2 action
    // that has element name = "SomeNameForAction2"
}</code></pre>
                </td>

                <td data-label="Step Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e299 ">
                  <p>Access the step's Element Name using <code>data.name</code>.</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>handleOmniStepLoadData(data) {
  switch(data.name) {
    case 'FirstStep':
      this.handleOmniFirstStepLoadData(data);
      break;
    case 'SecondStep':
      this.handleOmniSecondStepLoadData(data);
      break;
    default:
      // handle default case
  }
}

handleOmniFirstStepLoadData(data) {
    // perform some logic specific when a Step element which name is
    // FirstStep is loaded
}

handleOmniSecondStepLoadData(data) {
    // perform some logic specific when a Step element which name is
    // SecondStep is loaded
}</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e293 ">
                  <p>Access the action's Element Type using <code>data.type</code>.</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>handleOmniAction(data) {
  switch(data.type) {
    case 'Integration Procedure Action':
      this.handleIPActionPubsubEvents(data);
      break;
    case 'Remote Action':
      this.handleRemoteActionPubsubEvents(data);
      break;
    default:
      // handle default case
  }
}

handleIPActionPubsubEvents(data) {
    // perform some logic specific to Integration Procedure Actions
}

handleRemoteActionPubsubEvents(data) {
    // perform some logic specific to Remote Actions
}</code></pre>
                </td>

                <td data-label="Step Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28123e299 ">
                  <p style="margin-bottom:0;">n/a</p>
                </td>

              </tr>
            </tbody>
          </table>