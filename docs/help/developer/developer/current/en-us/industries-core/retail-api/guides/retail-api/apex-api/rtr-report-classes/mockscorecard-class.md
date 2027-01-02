---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcc41e707af301c4a15feebc709100860b747511c33318409a4fac9259fa088d
title: RTRReportResult.MockScoreCard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/mockscorecard-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/mockscorecard-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72e713999f8578aa7de14eaa475ca1d016a023f1599ede6fe7a3744377180333
products:
  - Consumer Goods
---

# RTRReportResult.MockScoreCard

This class is used to create mock responses for the unit test execution.

The `RTRReportResult.MockScoreCard` class extends `RTRReportResult.ScoreCard`.

The supported modifiers are `global` and `virtual`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`RTRReportResult.MockScoreCard​(Map<String, Decimal> kpiValues)`|The constructor for creating mock responses for the unit test execution. <br/>`kpiValues`: Map\<String, Decimal> . A map of a KPI name to a decimal value.<br/> The mocked value is returned when the `getValue` method is executed.|60.0|

## Example Implementation

To unit test a scorecard component, mock the scorecard values using the `MockScoreCard` class.


```nolang
@IsTest
  public static void myTestMethod() {
    // Setup

    // Setup your required data for the test

    // Expected RTR Report Filters
    Map<String, Object> expectedReportFilters = ...

    // Create a mock RTRReportResult
    cgcloud.RTRReportResult.MockRTRReportResult mockReportResult = new cgcloud.RTRReportResult.MockRTRReportResult(
      // Create a map with the returned report components
      new Map<String, cgcloud.RTRReportResult.ReportComponent>{
        // Flatlist component
        'ScoreCard' => new cgcloud.RTRReportResult.MockScoreCard(
          // For KPI, set the values
          new Map<String, Object>{ 'KPI1' => 123, 'KPI2' => 456 }
        )
      }
    );

    // Set the mock in RTRReportResult.execute so the call to this method
    // returns our mock response
    cgcloud.RTRReportResult.setMock(new List<Object>{ mockReportResult });

    // Test

    // Run your code to be tested. RTRReportResult.execute call will
    // return the mock result

    // Assert

    // Assert your code is working as expected.

    // You can also validate RTRReportResult.execute was called with the expected
    // parameters
    system.assertEquals('0001', mockReportResult.getSalesOrg());
    system.assertEquals('MySampleReport', mockReportResult.getReportName());
    system.assertEquals(expectedReportFilters, mockReportResult.getFilters());
  }
```

