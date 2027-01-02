---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5e534d56caacdb4f481ec049acd01859d55ec7514283936bc834cb1334dd237
title: Testing Asynchronous Callouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/callouts/apex-continuation-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86b2e6765a5c8d892bfdc933395c2fd1a43209702ee650f6c1b42c301b850195
products:
  - Salesforce Platform
---

# Testing Asynchronous Callouts

Write tests to test your controller and meet code coverage requirements for deploying or packaging Apex. Because Apex tests don’t support making callouts, you can simulate callout requests and responses. When you’re simulating a callout, the request doesn’t get sent to the external service, and a mock response is used.

The following example shows how to invoke a mock asynchronous callout in a test for a Web service call that uses `HTTPRequest`. To simulate callouts in continuations, call these methods of the `Test` class: [Test.setContinuationResponse()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_test.htm#apex_System_Test_setContinuationResponse) and [Test.invokeContinuationMethod()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_test.htm#apex_System_Test_invokeContinuationMethod).

The controller class to test is listed first, followed by the test class. The controller class from [Make Long-Running Callouts with Continuations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-overview.md) is reused here.



```apex
public with sharing class ContinuationController {
    // Unique label corresponding to the continuation request
    public String requestLabel;
    // Result of callout
    public String result {get;set;}
    // Endpoint of long-running service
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

This example shows the test class corresponding to the controller. This test class contains a test method for testing an asynchronous callout. In the test method, `Test.setContinuationResponse` sets a mock response, and `Test.invokeContinuationMethod` causes the callback method for the continuation to be executed. The test ensures that the callback method processed the mock response by verifying that the controller’s result variable is set to the expected response.



```apex
@IsTest
public with sharing class ContinuationTestingForHttpRequest {
    @IsTest
    public static void testWebService() {
        ContinuationController controller = new ContinuationController();
        // Invoke the continuation by calling the action method
        Continuation conti = (Continuation)controller.startRequest();

        // Verify that the continuation has the proper requests
        Map<String, HttpRequest> requests = conti.getRequests();
        Assert.areEqual(1, requests.size());
        Assert.isNotNull(requests.get(controller.requestLabel));

        // Perform mock callout
        // (i.e. skip the callout and call the callback method)
        HttpResponse response = new HttpResponse();
        response.setBody('Mock response body');
        // Set the fake response for the continuation
        Test.setContinuationResponse(controller.requestLabel, response);
        // Invoke callback method
        Object result = Test.invokeContinuationMethod(controller, conti);
        // result is the return value of the callback
        Assert.isNull(result);
        // Verify that the controller's result variable
        //   is set to the mock response.
        Assert.areEqual('Mock response body', controller.result);
    }
}
```
