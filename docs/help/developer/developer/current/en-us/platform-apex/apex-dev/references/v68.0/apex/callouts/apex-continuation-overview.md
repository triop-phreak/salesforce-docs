---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6aa182bd9c0ad5b7c16001da27f13de9e9c74236d49bfa61125788baebc6a45b
title: Make Long-Running Callouts with Continuations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/callouts/apex-continuation-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbf37443ce2bda21b9344b33988f7efab682cc609f3592479244a02d0f40da48
products:
  - Salesforce Platform
---

# Make Long-Running Callouts with Continuations

Use asynchronous callouts to make long-running requests from a Visualforce page or a Lightning component to an external Web service and process responses in callback methods.

An asynchronous callout is a callout that is made from a Visualforce page or a Lightning component for which the response is returned through a callback method. An asynchronous callout is also referred to as a _continuation_.

## Visualforce Example

This diagram shows the execution path of an asynchronous callout, starting from a Visualforce page. A user invokes an action on a Visualforce page that requests information from a Web service (step 1). The app server hands the callout request to the Continuation server before returning to the Visualforce page (steps 2–3). The Continuation server sends the request to the Web service and receives the response (steps 4–7), then hands the response back to the app server (step 8). Finally, the response is returned to the Visualforce page (step 9).

![Diagram for the execution flow of a continuation](https://developer.salesforce.com/media/apex-dev/apex_continuations_diagram.png)

Execution Flow of an Asynchronous Callout

A typical Salesforce application that benefits from asynchronous callouts contains a Visualforce page with a button. Users click that button to get data from an external Web service. For example, a Visualforce page that gets warranty information for a certain product from a Web service. Thousands of agents in the organization can use this page. Therefore, a hundred of those agents can click the same button to process warranty information for products at the same time. These hundred simultaneous actions exceed the [limit of concurrent long-running requests](https://developer.salesforce.com/docs/platform/apex-dev/references/limits/apex-gov-limits.md#per-transaction-certified-managed-package-limits) . But by using asynchronous callouts, the requests aren’t subjected to this limit and can be executed.

In the following example application, the button action is implemented in an Apex controller method. The action method creates a `Continuation` and returns it. After the request is sent to the service, the Visualforce request is suspended. The user must wait for the response to be returned before proceeding with using the page and invoking new actions. When the external service returns a response, the Visualforce request resumes and the page receives this response.

This is the Visualforce page of our sample application. This page contains a button that invokes the `startRequest` method of the controller that’s associated with this page. After the continuation result is returned and the callback method is invoked, the button renders the `outputText` component again to display the body of the response.



```visualforce
<apex:page controller="ContinuationController" showChat="false" showHeader="false">
   <apex:form >
      <!-- Invokes the action method when the user clicks this button. -->
      <apex:commandButton action="{!startRequest}"
              value="Start Request" reRender="result"/>
   </apex:form>

   <!-- This output text component displays the callout response body. -->
   <apex:outputText id="result" value="{!result}" />
</apex:page>
```

The following is the Apex controller that’s associated with the Visualforce page. This controller contains the action and callback methods.

**note:** Before you can call an external service, you must add the remote site to a list of authorized remote sites in the Salesforce user interface. From Setup, enter `Remote Site Settings` in the `Quick Find` box, then select **Remote Site Settings**, and then click **New Remote Site**.

If the callout specifies a named credential as the endpoint, you don’t need to configure remote site settings. A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. To set up named credentials, see Define a Named Credential in Salesforce Help. In your code, specify the named credential URL instead of the long-running service URL. A named credential URL contains the scheme `callout:`, the name of the named credential, and an optional path. For example, `callout:`_My_Named_Credential_`/`_some_path_.



```apex
public with sharing class ContinuationController {
    // Unique label corresponding to the continuation
    public String requestLabel;
    // Result of callout
    public String result {get;set;}
    // Callout endpoint as a named credential URL
    // or, as shown here, as the long-running service URL
    private static final String LONG_RUNNING_SERVICE_URL =
        '<Insert your service URL>';

   // Action method
    public Object startRequest() {
      // Create continuation with a timeout
      Continuation con = new Continuation(40);
      // Set callback method
      con.continuationMethod='processResponse';

      // Create callout request
      HttpRequest req = new HttpRequest();
      req.setMethod('GET');
      req.setEndpoint(LONG_RUNNING_SERVICE_URL);

      // Add callout request to continuation
      this.requestLabel = con.addHttpRequest(req);

      // Return the continuation
      return con;
    }

    // Callback method
    public Object processResponse() {
      // Get the response by using the unique label
      HttpResponse response = Continuation.getResponse(this.requestLabel);
      // Set the result variable that is displayed on the Visualforce page
      this.result = response.getBody();

      // Return null to re-render the original Visualforce page
      return null;
    }
}
```

**note:** - You can make up to three asynchronous callouts in a single continuation. Add these callout requests to the same continuation by using the `addHttpRequest` method of the `Continuation` class. The callouts run in parallel for this continuation and suspend the Visualforce request. Only after the external service returns all callouts, the Visualforce process resumes.
- Asynchronous callouts are supported only through a Visualforce page. Making an asynchronous callout by invoking the action method outside a Visualforce page, such as in the Developer Console, isn’t supported.
- Asynchronous callouts are available for Apex controllers and Visualforce pages saved in version 30.0 and later. If JavaScript remoting is used, version 31.0 or later is required.
- Asynchronous callouts, including callouts that specify named credentials as the callout endpoint, aren’t supported over Private Connect.

- **[Process for Using Asynchronous Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-process.md)**


    To use asynchronous callouts, create a `Continuation` object in an action method of a controller, and implement a callback method.

- **[Testing Asynchronous Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-testing.md)**


    Write tests to test your controller and meet code coverage requirements for deploying or packaging Apex. Because Apex tests don’t support making callouts, you can simulate callout requests and responses. When you’re simulating a callout, the request doesn’t get sent to the external service, and a mock response is used.

- **[Asynchronous Callout Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-limits.md)**


    When a continuation is executing, the continuation-specific limits apply. When the continuation returns and the request resumes, a new Apex transaction starts. All Apex and Visualforce limits apply and are reset in the new transaction, including the Apex callout limits.

- **[Making Multiple Asynchronous Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-multiple-callouts.md)**


    To make multiple callouts to a long-running service simultaneously from a Visualforce page, you can add up to three requests to the Continuation instance. An example of when to make simultaneous callouts is when you’re making independent requests to a service, such as getting inventory statistics for two products.

- **[Chaining Asynchronous Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-chained-callouts.md)**


    If the order of the callouts matters, or when a callout is conditional on the response of another callout, you can chain callout requests. Chaining callouts means that the next callout is made only after the response of the previous callout returns. For example, you might need to chain a callout to get warranty extension information after the warranty service response indicates that the warranty expired. You can chain up to three callouts.

- **[Making an Asynchronous Callout from an Imported WSDL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-callout-soap.md)**


    In addition to `HttpRequest`-based callouts, asynchronous callouts are supported in Web service calls that are made from WSDL-generated classes. The process of making asynchronous callouts from a WSDL-generated class is similar to the process for using the `HttpRequest` class.

**See Also**

- [Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials.md)
- [_Lightning Web Components Developer Guide_: Make Long-Running Callouts with Continuations](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.apex_continuations)
