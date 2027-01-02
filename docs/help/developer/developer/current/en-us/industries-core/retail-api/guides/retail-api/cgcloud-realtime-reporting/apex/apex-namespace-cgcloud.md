---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b13596dd5287f33cbe6b56d673248beeeb6e46c7dcfc68356806c0ac1146de4
title: CGCloud Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/apex/apex-namespace-cgcloud.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-namespace-cgcloud.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 021fb8aacee919f0591363d7b6032bb6d4430a3a7eecbbadf14e1daf2111ed03
products:
  - Consumer Goods
---

# CGCloud Namespace

The `CGCloud` namespace provides classes that allow you to customise Real Time Reporting (RTR) data extraction from Apex.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise** and **Unlimited** Editions that have Consumer Goods Cloud Trade Promotion Management enabled.|

The following are the classes in the `CGCloud` namespace.

-   **[RTRReportResult Class](https://developer.salesforce.com/docs/industries/retail-api/guide/rtrreportresult/apex-class-cgcloud-rtrreportresult.md#rtrreportresult-class)**  


    Use this class to execute the Trade Promotion Management Real Time Reporting (RTR) report and access the report data.

-   **[ReportComponent Class](https://developer.salesforce.com/docs/industries/retail-api/guide/reportcomponent/apex-class-cgcloud-rtrreportresult-reportcomponent.md#reportcomponent-class)**  


    Represents a Real Time Reporting (RTR) report UI component. This is an abstract class and can’t be instantiated.

-   **[FlatList Class](https://developer.salesforce.com/docs/industries/retail-api/guide/flatlist/apex-class-cgcloud-rtrreportresult-flatlist.md#flatlist-class)**  


    Represents a Real Time Reporting (RTR) report UI Flatlist component. This class extends the `ReportComponent` class.

-   **[FlatListRowIterable Class](https://developer.salesforce.com/docs/industries/retail-api/guide/flatlistrowiterable/apex-class-cgcloud-rtrreportresult-flatlistrowiterable.md#flatlistrowiterable-class)**  


    Represents a Real Time Reporting (RTR) report UI Flatlist component set of rows. This class implements the [`Iterable`](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_iterable.htm) interface that allows it to be used in batch processes.

-   **[FlatListRow Class](https://developer.salesforce.com/docs/industries/retail-api/guide/flatlistrow/apex-class-cgcloud-rtrreportresult-flatlistrow.md#flatlistrow-class)**  


    Represents a Real Time Reporting (RTR) report UI Flatlist component single rows.

-   **[ScoreCard Class](https://developer.salesforce.com/docs/industries/retail-api/guide/scorecard/apex-class-cgcloud-rtrreportresult-scorecard.md#scorecard-class)**  


    Represents a Real Time Reporting (RTR) report scorecard component. This class extends the `ReportComponent` class.


