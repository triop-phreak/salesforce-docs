---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2fb1288e7c8db2528b04e5de98af6a52932ed89deb9dde281937f763ba1e43f
title: RTRReportResult.MockException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/mockexception-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/mockexception-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 913a40f7332450b56618fe4e38a24c309acfc18dc1c3a8d909ef078a77878890
products:
  - Consumer Goods
---

# RTRReportResult.MockException

This class is used to create mock exceptions for the unit test execution.

The `RTRReportResult.MockException` class extends `Exception`.

The supported modifier is `global`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`RTRReportResult.MockException​(String message)`|The constructor for creating mock exceptions for the unit test execution. <br/>`message`: String. The message to return as part of the exception.|60.0|

## Example Implementation

To unit test error handling scenarios, set up a mock exception to be thrown during execution.


```nolang
 @IsTest
  public static void myTestMethod() {
    // Setup
    
    // Setup your required data for the test
    
    // Create a mock RTRReportResult
    cgcloud.RTRReportResult.MockException mockException = new cgcloud.RTRReportResult.MockException(
      'Sample Error'
    );
    
    // Set the mock in RTRReportResult.execute so the call to this method
    // returns our mock response
    cgcloud.RTRReportResult.setMock(new List<Object>{ mockException });
    
    // Test
    
    // Run your code to be tested. RTRReportResult.execute call will
    // throw a CGCloudException with the mock exception message
    
    // Assert
    
    // Assert your code is working as expected.
  }
```

