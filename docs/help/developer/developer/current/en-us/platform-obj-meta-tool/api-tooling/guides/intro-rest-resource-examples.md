---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c0ffdd1c52f12f421d728578457ef9fefdcdb318829265a0200efb59249ef10
title: REST Resource Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-resource-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resource-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bace2042dd60bf750f112b79f404d2af3ec42c0cc58b7556f69f8b928ee9b4c9
products:
  - Salesforce Platform
---

# REST Resource Examples

Robust examples using REST resources in the Tooling API.

## Example Setup

The following examples use Apex to execute REST requests, but you can use any standard REST tool to access the Tooling API.

**note:** The examples in this guide use a production login URL with _MyDomainName_ in place of the org’s My Domain name. The format for sandbox login URLs differs. To use these examples, update the login URL. You can find the My Domain name and My Domain login URL for your org on the My Domain page in Setup.

First, set up the connection to your org and the HTTP request type:



```apex
HttpRequest req = new HttpRequest();
req.setHeader('Authorization', 'Bearer ' + UserInfo.getSessionID());
req.setHeader('Content-Type', 'application/json');
```

At the end of each request, add the following code to send the request and retrieve the body of the response:



```apex
Http h = new Http();
HttpResponse res = h.send(req);
system.debug(res.getBody());
```

## Retrieve a Description

To get a description of all available objects in Tooling API:



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/sobjects/');
req.setMethod('GET');
```

To get a description of a specific Tooling API object, for example, [TraceFlag](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_traceflag.htm):



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/sobjects/
TraceFlag/');
req.setMethod('GET');
```

To get a description of all metadata for a specific Tooling API object, for example, [TraceFlag](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_traceflag.htm):



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/sobjects/
TraceFlag/describe/');
req.setMethod('GET');
```

## Manipulate Objects by ID

To create a new Tooling API object, for example, [MetadataContainer](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_metadatacontainer.htm):



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/sobjects/
MetadataContainer/');
req.setBody('{"Name":"TestContainer"}');
req.setMethod('POST');
```

**tip:** Use the ID from this call in the rest of the examples.

To retrieve a Tooling API object by ID, for example, [MetadataContainer](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_metadatacontainer.htm):



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/sobjects/
MetadataContainer/ + containerID + '/');
req.setMethod('GET');
```

To update a Tooling API object by ID, for example, [MetadataContainer](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_metadatacontainer.htm):



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/sobjects/
MetadataContainer/ + containerID + '/');
req.setBody('{"Name":"NewlyNamedContainer"}');
req.setMethod('PATCH');
```

To query a Tooling API object by ID, for example, [MetadataContainer](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_metadatacontainer.htm):



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/query/?q=
Select+id,Name+from+MetadataContainer+Where+ID=\'' + containerID +  '\'');
req.setMethod('GET');
```

## Query Within MetadataContainer

To query an object within a [MetadataContainer](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_metadatacontainer.htm):



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/query/?q=
Select+id,Body,LastSyncDate,Metadata+from+ApexClassMember+Where+MetadataContainerID=\'
+ containerID +  '\'');
req.setMethod('GET');
```

## Check Deployment Status

To check on the status of a deployment, using [ContainerAsyncRequest](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_containerasyncrequest.htm):



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/sobjects/
ContainerAsyncRequest/' + requestID + '/');
req.setMethod('GET');
```

## Execute Anonymous Apex

To execute anonymous Apex:



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/executeAnonymous/?
anonymousBody=System.debug('Test')%3B');
req.setMethod('GET');
```

For other examples, see [Execute Anonymous Apex with the executeAnonymous Resource](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-apex-anonymous.md).

## Retrieve Apex

To retrieve your Apex classes and triggers, and the global Apex classes and triggers from your installed managed packages:



```apex
req.setEndpoint('https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/apexManifest');
req.setMethod('GET');
```


## Execute Apex Unit Tests

To execute Apex unit tests, use the `runTestsSynchronous` or `runTestsAsynchronous` resource. This example illustrates how to `POST` to the `runTestsSynchronous` resource using JavaScript. The comment blocks show which objects these calls return.



```javascript
var xhttp = new XMLHttpRequest();
xhttp.open(
  "POST",
  "https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v68.0/tooling/runTestsSynchronous/",
  true,
);

// SESSION_ID is the session ID
xhttp.setRequestHeader("Authorization", "OAuth <SESSION_ID>");
xhttp.setRequestHeader("Accept", "application/json");

// testObject should include a list of object(s) with the classId and list of
//     desired test methods for the desired classes to be tested
testObject = {
  tests: [{ classId: "N0tARealClassId", testMethods: ["testMethod1", "testMethod2"] }],
};
requestObject = json.stringify(testObject);
response = xhttp.send(requestObject);
response = JSON.parse(response);

/*
{
  "successes": [
    {
      "namespace": null,
      "name": "MyTestClass",
      "methodName": "testMethod1",
      "id": "N0tARealTestId1",
      "time": 1167,
      "seeAllData": false
    },
    {
      "namespace": null,
      "name": "MyTestClass",
      "methodName": "testMethod2",
      "id": "N0tARealTestId2",
      "time": 47,
      "seeAllData": false
    }
  ],
  "failures": [
    {
      "type": "Class",
      "namespace": null,
      "name": "MyTestClass",
      "methodName": "testMethod3",
      "message": "System.AssertException: Assertion Failed",
      "stackTrace": "Class.MyTestClass.testMethod3: line 13, column 1",
      "id": "01pxx0000000JTpAAM",
      "seeAllData": false,
      "time": 27,
      "packageName": "MyTestClass"
    },
    {
      "type": "Class",
      "namespace": null,
      "name": "MyTestClass",
      "methodName": "testMethod4",
      "message": "System.AssertException: Assertion Failed",
      "stackTrace": "Class.MyTestClass.testMethod4: line 17, column 1",
      "id": "01pxx0000000JTpAAM",
      "seeAllData": false,
      "time": 32,
      "packageName": "MyTestClass"
    }
  ],
  "totalTime": 143,
  "apexLogId": "07Lxx0000000A9NEAU",
  "numFailures": 2,
  "codeCoverage": [
    
  ],
  "codeCoverageWarnings": [
    
  ],
  "numTestsRun": 4
}
*/

// Check how many tests ran
response["numTestRun"] === 4;
// Check how many tests passed
response["successes"].length === 2;

// Return a list of objects that correspond to the tests that passed
response["successes"];
/*
[
    {
      "id": "N0tARealTestId1",
      "methodName": "testMethod1",
      "name": "MyTestClass",
      "namespace": null,
      "seeAllData": false,
      "time": 1167
    }
  ]
*/

// Access the first object in the list
response["successes"][0]["name"] === "MyTestClass";
response["successes"][0]["methodName"] === "testMethod1";
// This ID refers to the classId
response["successes"][0]["id"] === "MyTestClass";
response["successes"][0]["time"] === 1167; // milliseconds

response["failures"];
/*
	{
      "type": "Class",
      "namespace": null,
      "name": "MyTestClass",
      "methodName": "testMethod3",
      "message": "System.AssertException: Assertion Failed",
      "stackTrace": "Class.MyTestClass.testMethod3: line 13, column 1",
      "id": "01pxx0000000JTpAAM",
      "seeAllData": false,
      "time": 27,
      "packageName": "MyTestClass"
    },
    {
      "type": "Class",
      "namespace": null,
      "name": "MyTestClass",
      "methodName": "testMethod4",
      "message": "System.AssertException: Assertion Failed",
      "stackTrace": "Class.MyTestClass.testMethod4: line 17, column 1",
      "id": "01pxx0000000JTpAAM",
      "seeAllData": false,
      "time": 32,
      "packageName": "MyTestClass"
    }
*/

response["failures"][0]["name"] === "MyTestClass";
response["failures"][0]["methodName"] === "testMethod3";
response["failures"][0]["message"] === "System.AssertException: Assertion Failed";
response["failures"][0]["stackTrace"] === "Class.MyTestClass.testMethod3: line 13, column 1";
response["failures"][0]["time"] === 27;
```
