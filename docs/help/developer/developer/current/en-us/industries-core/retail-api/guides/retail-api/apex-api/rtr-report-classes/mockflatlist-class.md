---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee385a10a54edf58f0a75ff3dcebe8fbdad286569b93e0cd747a1d9e59eb5cef
title: RTRReportResult.MockFlatlist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/mockflatlist-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/mockflatlist-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b046b6ec19429b1a1638937a7e6f7d007b62170be9e64eb52f41af5e6f7af3c4
products:
  - Consumer Goods
---

# RTRReportResult.MockFlatlist

This class is used to create mock responses for the unit test execution.

The `RTRReportResult.MockFlatlist` class extends `RTRReportResult.Flatlist`.

The supported modifiers are `global` and `virtual`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|RTRReportResult.MockFlatlist​(List\<RTRReportResult.MockFlatlistRow> rows)|The constructor for creating mock responses for the unit test execution. <br/>`rows`: List\<RTRReportResult.MockFlatlistRow> . The list of `MockFlatlistRow` instances contained in `MockFlatlist`.<br/> The mocked value is returned when the `getRows` method is executed on the `FlatlistRowIterable` instance.|60.0|

## Example Implementation

To unit test a Flatlist component in, mock the resulting report data rows with the `MockFlatlist` and `MockFlatlistRow` classes.


```nolang
@IsTest
  public static void myTestMethod() {
    // Setup

    // Setup your required data for the test

    // Expected RTR Report Filters
    Map<String, Object> expectedReportFilters = null; //...

    // Create a mock RTRReportResult
    cgcloud.RTRReportResult.MockRTRReportResult mockReportResult = new cgcloud.RTRReportResult.MockRTRReportResult(
      // Create a map with the returned report components
      new Map<String, cgcloud.RTRReportResult.ReportComponent>{
        // Flatlist component
        'FlatList' => new cgcloud.RTRReportResult.MockFlatlist(
          // For a flatlist, specify the mocked rows
          new List<cgcloud.RTRReportResult.MockFlatlistRow>{
            new cgcloud.RTRReportResult.MockFlatlistRow(
              // For each row, set the column values
              new Map<String, Object>{
                'RowType' => 'Product-Promo', // RowType is required
                'productdimension.id' => productid1,
                'KPI1' => 123,
                'KPI2' => 456
              }
            ),
            new cgcloud.RTRReportResult.MockFlatlistRow(
              // For each row, set the column values
              new Map<String, Object>{
                'RowType' => 'Product-Promo', // RowType is required
                'productdimension.id' => productid2,
                'KPI1' => 789,
                'KPI2' => 123
              }
            )
          }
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

