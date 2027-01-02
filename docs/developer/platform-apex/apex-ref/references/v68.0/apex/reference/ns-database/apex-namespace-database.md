---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 888f60ae1feadd3f54403b39340f9309ed4f700c85e2836b16524a03526da0a4
title: Database Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/apex-namespace-database.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-database.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d104d6f06697a7e7716ea5baf141527baf140a204bca08f3a35f17e1c7f0294c
products:
  - Salesforce Platform
---

# Database Namespace

The `Database` namespace provides classes used with DML operations.

The following are the classes in the `Database` namespace.

-   **[Batchable Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/batchable/apex-interface-database-batchable.md#batchable-interface)**  


    The class that implements this interface can be executed as a batch Apex job.

-   **[BatchableContext Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/batchablecontext/apex-interface-database-batchablecontext.md#batchablecontext-interface)**  


    Represents the parameter type of a batch job method and contains the batch job ID. This interface is implemented internally by Apex.

-   **[Cursor Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/cursor/apex-class-database-cursor.md#cursor-class)**  


    Contains methods to fetch records and to get the number of cursor rows returned from a SOQL query.

-   **[CursorFetchResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/cursorfetchresult/apex-class-database-cursorfetchresult.md#cursorfetchresult-class)**  


    This class encapsulates the result of a `PaginationCursor.fetchPage()` call. It contains methods that get the rows for the current page, the start index of the next page, and the number of deleted rows skipped during the fetch operation. It also contains a method that indicates whether the pagination cursor has fetched all available rows in the result set.

-   **[DeletedRecord Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/deletedrecord/apex-class-database-deletedrecord.md#deletedrecord-class)**  


    Contains information about a deleted record.

-   **[DeleteResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)**  


    Represents the result of a delete DML operation returned by the `Database.delete` method.

-   **[DMLOptions Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)**  


    Enables you to set options related to DML operations.

-   **[DmlOptions.AssignmentRuleHeader Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/dmloptions.assignmentruleheader/apex-class-database-assignmentruleheader.md#dmloptionsassignmentruleheader-class)**  


    Enables setting assignment rule options.

-   **[DMLOptions.DuplicateRuleHeader Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/dmloptions.duplicateruleheader/apex-class-database-dmloptions-duplicateruleheader.md#dmloptionsduplicateruleheader-class)**  


    Determines options for using duplicate rules to detect duplicate records. Duplicate rules are part of the Duplicate Management feature.

-   **[DmlOptions.EmailHeader Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/dmloptions.emailheader/apex-class-database-emailheader.md#dmloptionsemailheader-class)**  


    Enables setting email options.

-   **[DuplicateError Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/duplicateerror/apex-class-database-duplicateerror.md#duplicateerror-class)**  


    Contains information about an error that occurred when an attempt was made to save a duplicate record. Use if your organization has set up duplicate rules, which are part of the Duplicate Management feature.

-   **[EmptyRecycleBinResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/emptyrecyclebinresult/apex-methods-system-database-emptyrecyclebinresult.md#emptyrecyclebinresult-class)**  


    The result of the emptyRecycleBin DML operation returned by the `Database.emptyRecycleBin` method.

-   **[Error Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/error/apex-methods-system-database-error.md#error-class)**  


    Represents information about an error that occurred during a DML operation when using a Database method.

-   **[GetDeletedResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/getdeletedresult/apex-class-database-getdeletedresult.md#getdeletedresult-class)**  


    Contains the deleted records retrieved for a specific sObject type and time window.

-   **[GetUpdatedResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/getupdatedresult/apex-class-database-getupdatedresult.md#getupdatedresult-class)**  


    Contains the result for the `Database.getUpdated` method call.

-   **[LeadConvert Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)**  


    Contains information used for lead conversion.

-   **[LeadConvertResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)**  


    The result of a lead conversion.

-   **[MergeResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)**  


    Contains the result of a merge Database method operation.

-   **[PaginationCursor Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/paginationcursor/apex-class-database-paginationcursor.md#paginationcursor-class)**  


    This class represents a pagination cursor that can traverse a SOQL query result set. It contains methods that fetch rows by page. It also contains a method that returns the total number of rows in the result set.

-   **[QueryLocator Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/querylocator/apex-methods-system-database-batch.md#querylocator-class)**  


    Represents the record set returned by `Database.getQueryLocator` and used with Batch Apex.

-   **[QueryLocatorIterator Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/querylocatoriterator/apex-class-database-querylocatoriterator.md#querylocatoriterator-class)**  


    Represents an iterator over a query locator record set.

-   **[QueryOptions Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/queryoptions/apex-class-database-queryoptions.md#queryoptions-class)**  


    Contains an immutable configuration for the SOQL `SET OPTIONS` clause.

-   **[QueryOptionsBuilder Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/queryoptionsbuilder/apex-class-database-queryoptionsbuilder.md#queryoptionsbuilder-class)**  


    Contains methods to build an immutable `Database.QueryOptions` instance.

-   **[SaveResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)**  


    The result of an insert or update DML operation returned by a Database method.

-   **[UndeleteResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md#undeleteresult-class)**  


    The result of an undelete DML operation returned by the `Database.undelete` method.

-   **[UpsertResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-database/upsertresult/apex-methods-system-database-upsertresult.md#upsertresult-class)**  


    The result of an upsert DML operation returned by the `Database.upsert` method.


