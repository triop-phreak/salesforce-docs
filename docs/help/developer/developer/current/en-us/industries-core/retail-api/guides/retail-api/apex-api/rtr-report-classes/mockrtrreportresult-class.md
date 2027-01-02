---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8eb7a8b618cc01adde9421bc55e37bdd81a97ea64cf12187ada3655dd13af5e
title: RTRReportResult.MockRTRReportResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/mockrtrreportresult-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/mockrtrreportresult-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cde80e53d6f54870dd6902cfb60e1e4d7829381828f58fd36dc2fe5338bf0767
products:
  - Consumer Goods
---

# RTRReportResult.MockRTRReportResult

This class is used to create mock responses for the unit test execution.

The `RTRReportResult.MockRTRReportResult` class extends `RTRReportResult`.

The supported modifiers are `global` and `virtual`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`RTRReportResult.MockRTRReportResult​(Map<String, RTRReportResult.ReportComponent>​ components)`|The constructor for creating mock responses for the unit test execution. <br/>`components`: Map\<String, RTRReportResult.ReportComponent> . A map of a reporting component name to a mock report component instance.<br/> The mocked value is returned when the `getComponent` method is executed.|60.0|

## Example Implementation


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

