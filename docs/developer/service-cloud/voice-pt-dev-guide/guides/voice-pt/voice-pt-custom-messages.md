---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15acce5e62d2a9d13d79decccf4c6c391ae71589594ee8956394d5fc814ebc6e
title: Customize Error Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-custom-messages.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-custom-messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f69c3a0964162f1a5a104fd824fd8a6085f0c2699495965d7ba69c9a52004e0b
products:
  - Service Cloud Voice
---

# Customize Error Messages

Improve rep efficiency by displaying custom error messages in the Omni-Channel utility whenever a telephony action fails. By default, generic labels are displayed.

Custom error messages can be displayed in response to failed telephony actions. For example, you can display a custom error message in response to a failed `acceptCall` action. Here’s an example of how the custom error message flow works when the `acceptCall` telephony action fails.

1.  The rep tries to accept the call.
2.  Salesforce passes this information to the Connector API (`vendorConnector`), which in turn passes the information to your telephony provider.
3.  The Connector API responds.
4.  If the error is of type `CustomError`, Salesforce displays a custom error message. Otherwise, the default error string for `MESSAGE_TYPE.ACCEPT_CALL` is displayed.

Here’s a sample, taken from the [baseConnector.js file in GitHub](https://github.com/salesforce/scv-connector-base/blob/master/src/main/baseConnector.js).

```javascript
} catch (e) {
  isSupervisorConnected = false;
  if (e instanceof CustomError) {
    dispatchCustomError(e, constants.MESSAGE_TYPE.ACCEPT_CALL);
  } else {
    dispatchInfo(constants.INFO_TYPE.CAN_NOT_ACCEPT_THE_CALL, {messagetype: constants.MESSAGE_TYPE.ACCEPT_CALL, additionalInfo: e});
  }
}
```

Custom error messages can also be displayed at any time based on the `publishError` event type (`eventType`). Here’s an example of how the custom error message flow works with `publishError` `MUTE_TOGGLE` event type.

1.  The rep mutes the call.
2.  Salesforce passes this information to the Connector API (`vendorConnector`), which in turn passes the information to your telephony provider.
3.  The Connector API responds.
4.  If the error is of type `CustomError`, Salesforce displays a custom error message. Otherwise, the default error string for `ERROR_TYPE.CAN_NOT_MUTE_ALL` is displayed.

Here’s a sample, taken from the [baseConnector.js file in GitHub](https://github.com/salesforce/scv-connector-base/blob/master/src/main/baseConnector.js).

```javascript
} catch (e) {
  if (e instanceof CustomError) {
    dispatchCustomError(e, constants.MESSAGE_TYPE.MUTE);
  } else {
    dispatchError(constants.ERROR_TYPE.CAN_NOT_MUTE_CALL, e, constants.MESSAGE_TYPE.MUTE);
  }
}
```

After you create a custom error message, whenever you invoke an API, a promise object is returned. If the promise resolves to a failure, Salesforce looks for a CustomError object to the promise response. If a CustomError object exists in the response, Salesforce displays the custom error. Otherwise, the default error message is displayed.

**note:** If a CustomError object exists in the promise response but Salesforce can’t find the labelName, the following message appears, and Salesforce doesn’t fall back to the generic error message, “We couldn’t find [namespace.customErrorLabel].”

Whenever you create a custom error message, perform a test to ensure the message appears when the appropriate telephony action or event fails. Perform the test through the Errors section of your demo connector phone simulator. You can find out more about the Errors section in the [remote.html file of the demo connector in GitHub](https://github.com/salesforce-misc/byo-demo-connector/blob/main/public/remote.html):

```html
<div class="slds-checkbox">
  <input type="checkbox" name="options" id="throwErrorCheckbox"></input>
  <label class="slds-checkbox__label" for="throwErrorCheckbox">
  <span class="slds-checkbox_faux"></span>
  <span class="slds-form-element__label">Display an error</span>
  </label>
</div>
```

## Create Custom Error Messages

There are two ways to create custom error messages:

-   Create the custom labels for the error messages through the UI by following the steps in the [Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5) page.
-   Create the custom labels for the error messages yourself, distribute them in a managed package to AppExchange, and finally deploy the managed package in your org. See the `CustomError` Connector API object for more information.

After you create a custom error message, perform a test to ensure the message appears when the appropriate telephony action or event fails.

## Test Custom Error Messages

You can only test one custom error message at a time. Repeat these steps for each custom error message you want to test.

To test the custom error messages you configured:

1.  In the Errors section of your demo connector phone simulator, select **Display on error** to display the message during the simulation.
2.  In the text box, enter the custom label you want to test. The custom label must be in the format `<namespace>.<labelName>`, where namespace is the name of the Salesforce org’s namespace prefix, and labelName is the name of the custom label in your org. If you don’t have a namespace, set the value to `c`. For example, `c.cannotMuteLabel`.
3.  Simulate the telephony action or event in the Omni-Channel utility and view the error message to make sure the customized version appears.
4.  Deselect **Display or error** after you're done testing your custom error messages.

**See Also**  


-   [*Salesforce Help:* Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5)
-   [*Service Cloud Connector API Reference*: publishError](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publisherror.html)
-   [*Service Cloud Connector API Reference*: customError](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-customerror.html)
-   [Create and Deploy Your Package](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-deploy-package.md)
-   [Test Your Implementation with the Voice Call Simulator](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-test-implementation.md)

