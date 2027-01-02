---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cd864b1606add6d7da6da4f5f98ce5892bf06b3493341fd166ae770412e685a
title: Process for Using Asynchronous Callouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/callouts/apex-continuation-process.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfdb4e1d13cb59d429d40efeae0c4a4b72cc7731daedaab31592abef6fcfa385
products:
  - Salesforce Platform
---

# Process for Using Asynchronous Callouts

To use asynchronous callouts, create a `Continuation` object in an action method of a controller, and implement a callback method.

## Invoking an Asynchronous Callout in an Action Method

To invoke an asynchronous callout, call the external service by using a `Continuation` instance in your Visualforce action method. When you create a continuation, you can specify a timeout value and the name of the callback method. For example, the following creates a continuation with a 60-second timeout and a callback method name of `processResponse`.



```apex
Continuation cont = new Continuation(60);
cont.continuationMethod = 'processResponse';
```

Next, associate the `Continuation` object to an external callout. To do so, create the HTTP request, and then add this request to the continuation as follows:



```apex
String requestLabel = cont.addHttpRequest(request);
```

**note:** This process is based on making callouts with the HttpRequest class. For an example that uses a WSDL-based class, see [Making an Asynchronous Callout from an Imported WSDL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-callout-soap.md).

The method that invokes the callout (the action method) must return the `Continuation` object to instruct Visualforce to suspend the current request after the system sends the callout and waits for the callout response. The `Continuation` object holds the details of the callout to be executed.

This is the signature of the method that invokes the callout, where _calloutActionMethodName_ is a placeholder value. The Object return type represents a `Continuation`.



```apex
public Object calloutActionMethodName()
```

## Defining a Callback Method

The response is returned after the external service finishes processing the callout. You can specify a callback method for asynchronous execution after the callout returns. This callback method must be defined in the controller class where the callout invocation method is defined. You can define a callback method to process the returned response, such as retrieving the response for display on a Visualforce page.

The callback method doesn’t take any arguments and has this signature, where _callbackMethodName_ is a placeholder value:



```apex
public Object callbackMethodName()
```

The Object return type represents a `Continuation`, a `PageReference`, or `null`. To render the original Visualforce page and finish the Visualforce request, return `null` in the callback method.

If the action method uses JavaScript remoting (is annotated with `@RemoteAction`), the callback method must be static and has the following supported signatures, where _callbackMethodName_, _labels_, and _state_ are placeholder values.



```apex
public static Object callbackMethodName(List< String> labels, Object state)
```

Or:



```apex
public static Object callbackMethodName(Object state)
```

The _labels_ parameter is supplied by the system when it invokes the callback method and holds the labels associated with the callout requests made. The _state_ parameter is supplied by setting the [Continuation.state](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Continuation.htm#apex_System_Continuation_state) property in the controller.

This table lists the return values for the callback method. Each return value corresponds to a different behavior.

| Callback Method Return Value | Request Lifecycle and Outcome                                                                                                                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `null`                       | The system finishes the Visualforce page request and renders the original Visualforce page (or a portion of it).                                                                                       |
| `PageReference`              | The system finishes the Visualforce page request and redirects to a new Visualforce page.<br/>(Use query parameters in the `PageReference` to pass the results of the `Continuation` to the new page.) |
| `Continuation`               | The system suspends the Visualforce request again and waits for the response of a new callout. Return a new `Continuation` in the callback method to chain asynchronous callouts.                      |

**note:** If the `continuationMethod` property isn’t set for a continuation, the same action method that made the callout is called again when the callout response returns.

**See Also**

- [_Apex Reference Guide_: Continuation Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Continuation.htm)
