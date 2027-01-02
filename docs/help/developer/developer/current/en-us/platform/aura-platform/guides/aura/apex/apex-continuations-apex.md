---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 688ae3f043287263cc730ea713e55c5eb1430b66c1dcc457798a2ed015d926bc
title: Work with a Continuation in an Apex Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/apex/apex-continuations-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e7607c68f6db542c846032d9ae18324c6bc1a3d83b0c070ff801b81cd9f07d3
products:
  - Salesforce Platform
---

# Work with a Continuation in an Apex Class

To work with a continuation in an Apex class, use the Apex `Continuation` object.

1.  Before you can call an external service, you must add the remote site to a list of authorized remote sites in the Salesforce user interface. From Setup, in the Quick Find box, enter `Remote Site Settings`. Select **Remote Site Settings**, and then click **New Remote Site**. Add the callout URL corresponding to `LONG_RUNNING_SERVICE_URL` in the Apex Class Continuation example below.

    If the callout specifies a named credential as the endpoint, you don’t need to configure remote site settings. A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. In your code, specify the named credential URL instead of the long-running service URL.

2.  To make a long-running callout, define an Apex method that returns a `Continuation` object. (Don’t worry about the attributes of the `@AuraEnabled` annotation yet. We explain that soon.)

    ```apex
    @AuraEnabled(continuation=true cacheable=true)
    public static Object startRequest() {
        // Create continuation. Argument is timeout in seconds.
        Continuation con = new Continuation(40);
        // more to come here
        return con;
    }
    ```

3.  Set an Apex callback method to be invoked after the callout completes in the `continuationMethod` property of the `Continuation` object. In this example, the callback method is `processResponse`. The callback method must be in the same Apex class.

    ```apex
    con.continuationMethod='processResponse';
    ```

4.  Set the endpoint for a callout by adding an `HttpRequest` object to the `Continuation` object. A single `Continuation` object can contain a maximum of three callouts. Each callout must have a remote site or named credential defined in Setup.

    ```apex
    HttpRequest req = new HttpRequest();
    req.setMethod('GET');
    req.setEndpoint(LONG_RUNNING_SERVICE_URL);
    con.addHttpRequest(req);
    
    ```

5.  Set data to pass to the callback method in the `state` property of the `Continuation` object. The `state` property has an `Object` type so you can pass in any data type that’s supported in Apex.

    ```apex
    con.state='Hello, World!';
    ```

6.  Code the logic in the Apex callback. When all the callouts set in the `Continuation` object have completed, the Apex callback method, `processResponse`, is invoked. The callback method has two parameters that you can access.

    ```apex
    public static Object processResponse(List<String> labels, Object state)
    ```

    1.  `labels`—A list of labels, one for each request in the continuation. These labels are automatically created.
    2.  `state`—The state that you set in the `state` property in your `Continuation` object.
7.  Get the response for each request in the continuation. For example:

    ```apex
    HttpResponse response = Continuation.getResponse(labels[0]);
    ```

8.  Return the results to the JavaScript controller.


For example, here’s a complete Apex class that ties together all the earlier steps.

```apex
public with sharing class SampleContinuationClass {
    // Callout endpoint as a named credential URL
    // or, as shown here, as the long-running service URL
    private static final String LONG_RUNNING_SERVICE_URL =
        '<insert your callout URL here>';
    
    // Action method
    @AuraEnabled(continuation=true cacheable=true)
    public static Object startRequest() {
      // Create continuation. Argument is timeout in seconds.
      Continuation con = new Continuation(40);
      // Set callback method
      con.continuationMethod='processResponse';
      // Set state
      con.state='Hello, World!';
      // Create callout request
      HttpRequest req = new HttpRequest();
      req.setMethod('GET');
      req.setEndpoint(LONG_RUNNING_SERVICE_URL);
      // Add callout request to continuation
      con.addHttpRequest(req);
      // Return the continuation
      return con;
    }
    
    // Callback method
    @AuraEnabled(cacheable=true)
    public static Object processResponse(List<String> labels, Object state) {
      // Get the response by using the unique label
      HttpResponse response = Continuation.getResponse(labels[0]);
      // Set the result variable
      String result = response.getBody();
      return result;
    }
}
```

**See Also**  


-   [Make Long-Running Callouts with Continuations](https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations.md)

