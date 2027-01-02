---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fa5bcca5d248f151c778c5e85a2d732d8b971d0126dfbf66d9eca9af1fe73cd
title: RTRReportResult.MockFlatlistRow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/mockflatlistrow-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/mockflatlistrow-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4ac88561b7cafeaab0173969107403e024728fe6ee60f156a78121701337455
products:
  - Consumer Goods
---

# RTRReportResult.MockFlatlistRow

This class is used to create mock responses for the unit test execution.

The `RTRReportResult.MockFlatlistRow` class extends `RTRReportResult.FlatlistRow`.

The supported modifiers are `global` and `virtual`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|RTRReportResult.MockFlatlistRow​(Map\<String, Object> rowData)|The constructor for creating mock responses for the unit test execution. <br/>`rowData`: Map\<String, Object> . A map of String to Object that contains different values for all the columns of `MockFlatlistRow`.<br/> The mocked value is returned when the `getColumnValue` method is executed.<br/> The map must have a key called `RowType`, which sets the type for the row. If a map is provided without this key, this constructor throws an exception. |60.0|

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

