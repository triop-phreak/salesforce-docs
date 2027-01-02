---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a796858044f83a7aa7c451f196ed3a95599943725bc84fe263b62822cec8ba3a
title: RTRReportResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/rtrreportresult-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtrreportresult-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f3af7223724636daa514e17bce0156484272969e726d5669dcb46e1acaa1019
products:
  - Consumer Goods
---

# RTRReportResult

The `RTRReportResult` Apex class provides methods to access and process RTR reports.

The supported modifiers are `global`, `virtual`, and `with sharing`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`static RTRReportResult execute(String name, String salesOrg, Map<String, Object> filters)`|Executes an RTR report and retrieves all the report data. <ul><li>`name`: String. The internal name of the RTR report configuration to execute.</li><li>`salesOrg`: String. The sales org name to execute the report.</li><li>`filters`: Map\<String, Object\>. The report filters as defined in the RTR report metadata. For a list of possible filter types, see [Report Execution Filter Types and Limits](https://developer.salesforce.com/docs/industries/retail-api/guide/report-execution-filters.md).</li></ul>|60.0|
|`static void setMock(List<Object> results)`|Sets up mock results for unit test execution.<br/>`results`: List\<Object>. A list of object instances of type:<br/><ul><li>`RTRReportResult`</li><li>`RTRReportResult.MockException`</li></ul><br/>When running unit tests, the system returns the mock value of the results in the order in which they were specified. For example, for the third execute call, the third item on the list is returned.<br/> If the mock result is an instance of `RTRReportResult.MockException`, the method throws `CGCloudException`.|60.0|
|`ReportComponent getComponent(String name)`|Retrieves an instance of the reporting UI component. <br/>`name`: String. The reporting component name as defined in the`uimapping` report metadata.<br/>To access the information inside the report, cast the result of this method to the correct type. For example, if the component is Flatlist, cast the return to `RTRReportResult.Flatlist`.<br/>This method throws an exception if the component doesn’t exist in the report, or it’s not from a valid type.|60.0|
|`String getSalesOrg()`|Returns the sales org used for the RTR report execution.|60.0|
|`String getReportName()`|Returns the report name used for the RTR report execution.|60.0|
|`Map<String, Object> getFilters()`|Returns the filters used for the RTR report execution.|60.0|

## Example Implementation

Here’s an example implementation of the execute method.


```nolang
cgcloud.RTRReportResult reportResult = cgcloud.RTRReportResult.execute(
    'Promotion Report',  // Report Name
    '0001',  // Sales Org
    new Map<String, Object> { // Report filters
        'periodmonth' => new Map<String, Object> {
            'start' => 0,
            'total' => 12,
            'year' => 2022
        },
        'accountsfids' => new List<String> {'001SL0000004dfgYAA'},
        'productsfids' => new List<String> {'01tSL00000018oNYAQ'},
        'promo_templatesfid' => new List<String> {'a2USL0000000js12AA', 'a2USL0000000jrz2AA'},
        'promo_phase' => new List<String> {
            'Planning',
            'Modeling',
            'Committed',
            'ForApproval'
        },
        'productlevel'=> 'product'
    }
);
```

Here’s an example implementation of how to use the setMock method to unit test multiple execute calls.


```nolang
@IsTest
  public static void myTestMethod() {
    // Setup
    
    // Setup your required data for the test
    
    // Create a mock RTRReportResult
    cgcloud.RTRReportResult.MockRTRReportResult mockReportResult1 = ...
    cgcloud.RTRReportResult.MockRTRReportResult mockReportResult2 = ...
    cgcloud.RTRReportResult.MockException mockException = ...
    
    // Set the mock in RTRReportResult.execute so the call to this method
    // returns our mock response
    cgcloud.RTRReportResult.setMock(
      new List<Object>{ mockReportResult1, mockReportResult2, mockException }
    );
    
    // Test
    
    // Run your code to be tested. RTRReportResult.execute call will
    // return each mock result (RTRReporResult or throw exception)
    // for each "execute" method called.
    // - First execute call will return first mock in list
    // - Second execute call will return second mock in list
    // - Third execute call will return third mock in list (in this case, it'll throw an exception)
    
    // Assert
    
    // Assert your code is working as expected.
  }
```

