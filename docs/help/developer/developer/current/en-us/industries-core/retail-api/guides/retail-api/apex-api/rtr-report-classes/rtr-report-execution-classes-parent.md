---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37549a741b4ad1ef60e0394a8f0c03949136d0aedc8f41e30183476e9caa5dd1
title: RTR Report Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/rtr-report-execution-classes-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-report-execution-classes-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 344d3224965724ab0b9f56b5635f870b371eae2f0a5583dbf7034a3333361fd0
products:
  - Consumer Goods
---

# RTR Report Classes

The RTR report-related APEX classes provide programmatic access to the TPM Real Time Reporting (RTR) report data.

Use these classes to:

-   Execute RTR reports.
-   Specify filters for the report execution.
-   Retrieve data from a Flatlist component.
-   Retrieve data from a ScoreCard component.
-   Create unit tests for the RTR report-related features and generate mock report results to test the different paths of your code.

-   **[RTRReportResult](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/rtrreportresult-class.md)**  


    The `RTRReportResult` Apex class provides methods to access and process RTR reports.

-   **[RTRReportResult.ReportComponent](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/reportcomponent-class.md)**  


    This class represents an RTR Report UI component.

-   **[RTRReportResult.ScoreCard](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/scorecard-class.md)**  


    This class represents an RTR Report UI ScoreCard component.

-   **[RTRReportResult.Flatlist](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/flatlist-class.md)**  


    This class represents an RTR Report UI Flatlist component.

-   **[RTRReportResult.FlatlistRow](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/flatlistrow-class.md)**  


    This class represents a single row in an RTR Report UI Flatlist component. 

-   **[RTRReportResult.FlatlistRowIterable](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/flatlistrowiterable-class.md)**  


    This class represents a set of rows in an RTR Report UI Flatlist component.

-   **[RTRReportResult.MockException](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/mockexception-class.md)**  


    This class is used to create mock exceptions for the unit test execution.

-   **[RTRReportResult.MockRTRReportResult](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/mockrtrreportresult-class.md)**  


    This class is used to create mock responses for the unit test execution.

-   **[RTRReportResult.MockScoreCard](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/mockscorecard-class.md)**  


    This class is used to create mock responses for the unit test execution.

-   **[RTRReportResult.MockFlatlist](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/mockflatlist-class.md)**  


    This class is used to create mock responses for the unit test execution.

-   **[RTRReportResult.MockFlatlistRow](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/mockflatlistrow-class.md)**  


    This class is used to create mock responses for the unit test execution.

-   **[Report Execution Filter Types and Limits](https://developer.salesforce.com/docs/industries/apex-api/rtr-report-classes/report-execution-filters.md)**  


    Here are the different types of filters you can specify to execute a report.


