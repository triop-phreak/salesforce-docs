---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6df66ca7a518826c2398f5bc6ad79a59827223928d850c9bd9695ccf83e6146
title: Database Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/database/apex-methods-system-database.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e04846ef1ad35a521e6619165b70fb962fec3fdc9e827e364cbfc82d5407b5a3
products:
  - Salesforce Platform
---

# Database Class

Contains methods for creating and manipulating data.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Some Database methods also exist as DML statements.

By default, database operations run in user mode. To explicitly specify the access mode of database operation, set the `accessLevel` parameter.

**See Also**  


-   [Apex DML Operations](https://developer.salesforce.com/docs/platform/apex-ref/dml/apex-dml-section.md)

## Database Methods

The following are methods for `Database`. All methods are static.

-   **[convertLead(leadToConvert, accessLevel)](#convertleadleadtoconvert-accesslevel)**  


    Converts a lead into an account and contact, and, optionally, an opportunity.

-   **[convertLead(leadsToConvert, accessLevel)](#convertleadleadstoconvert-accesslevel)**  


    Converts a list of LeadConvert objects into accounts and contacts, and, optionally, opportunities.

-   **[convertLead(leadToConvert, allOrNone)](#convertleadleadtoconvert-allornone)**  


    Converts a lead into an account and contact, as well as (optionally) an opportunity.

-   **[convertLead(leadsToConvert, allOrNone)](#convertleadleadstoconvert-allornone)**  


    Converts a list of LeadConvert objects into accounts and contacts, as well as (optionally) opportunities.

-   **[convertLead(leadToConvert, dmlOptions)](#convertleadleadtoconvert-dmloptions)**  


    Converts a lead into an account and contact, as well as (optionally) an opportunity.

-   **[convertLead(leadsToConvert, dmlOptions)](#convertleadleadstoconvert-dmloptions)**  


    Converts a list of LeadConvert objects into accounts and contacts, as well as (optionally) opportunities.

-   **[convertLead(leadToConvert, allOrNone, accessLevel)](#convertleadleadtoconvert-allornone-accesslevel)**  


    Converts a lead into an account and contact, as well as (optionally) an opportunity.

-   **[convertLead(leadsToConvert, allOrNone, accessLevel)](#convertleadleadstoconvert-allornone-accesslevel)**  


    Converts a list of LeadConvert objects into accounts and contacts, as well as (optionally) opportunities.

-   **[convertLead(leadToConvert, dmlOptions, accessLevel)](#convertleadleadtoconvert-dmloptions-accesslevel)**  


    Converts a lead into an account and contact, as well as (optionally) an opportunity.

-   **[convertLead(leadsToConvert, dmlOptions, accessLevel)](#convertleadleadstoconvert-dmloptions-accesslevel)**  


    Converts a list of LeadConvert objects into accounts and contacts, as well as (optionally) opportunities.

-   **[countQuery(query)](#countqueryquery)**  


    Returns the number of records that a dynamic SOQL query would return when executed.

-   **[countQuery(query, accessLevel)](#countqueryquery-accesslevel)**  


    Returns the number of records that a dynamic SOQL query would return when executed.

-   **[countQueryWithBinds(query, bindMap, accessLevel)](#countquerywithbindsquery-bindmap-accesslevel)**  


    Returns the number of records that a dynamic SOQL query would return when executed. Bind variables in the query are resolved from the _bindMap_ Map parameter directly with the key, rather than from Apex code variables.

-   **[delete(recordToDelete, allOrNone)](#deleterecordtodelete-allornone)**  


    Deletes an existing sObject record, such as an individual account or contact, from your organization's data.

-   **[delete(recordsToDelete, allOrNone)](#deleterecordstodelete-allornone)**  


    Deletes a list of existing sObject records, such as individual accounts or contacts, from your organization’s data.

-   **[delete(recordID, allOrNone)](#deleterecordid-allornone)**  


    Deletes existing sObject records, such as individual accounts or contacts, from your organization’s data.

-   **[delete(recordIDs, allOrNone)](#deleterecordids-allornone)**  


    Deletes a list of existing sObject records, such as individual accounts or contacts, from your organization’s data.

-   **[delete(recordToDelete, allOrNone, accessLevel)](#deleterecordtodelete-allornone-accesslevel)**  


    Deletes an existing sObject record, such as an individual account or contact, from your organization's data.

-   **[delete(recordsToDelete, allOrNone, accessLevel)](#deleterecordstodelete-allornone-accesslevel)**  


    Deletes a list of existing sObject records, such as individual accounts or contacts, from your organization’s data.

-   **[delete(recordID, allOrNone, accessLevel)](#deleterecordid-allornone-accesslevel)**  


    Deletes existing sObject records, such as individual accounts or contacts, from your organization’s data.

-   **[delete(recordIDs, allOrNone, accessLevel)](#deleterecordids-allornone-accesslevel)**  


    Deletes a list of existing sObject records, such as individual accounts or contacts, from your organization’s data.

-   **[deleteAsync(sobjects, callback)](#deleteasyncsobjects-callback)**  


    Initiates requests to delete the external data that corresponds to the specified external object records. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processDelete` method is called for each record after deletion.

-   **[deleteAsync(sobject, callback)](#deleteasyncsobject-callback)**  


    Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processDelete` method is called after deletion.

-   **[deleteAsync(sobjects)](#deleteasyncsobjects)**  


    Initiates requests to delete the external data that corresponds to the specified external object records. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

-   **[deleteAsync(sobject)](#deleteasyncsobject)**  


    Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

-   **[deleteAsync(sobjects, callback, accessLevel)](#deleteasyncsobjects-callback-accesslevel)**  


    Initiates requests to delete the external data that corresponds to the specified external object records. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processDelete` method is called for each record after deletion.

-   **[deleteAsync(sobject, callback, accessLevel)](#deleteasyncsobject-callback-accesslevel)**  


    Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processDelete` method is called after deletion.

-   **[deleteAsync(sobjects, accessLevel)](#deleteasyncsobjects-accesslevel)**  


    Initiates requests to delete the external data that corresponds to the specified external object records. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

-   **[deleteAsync(sobject, accessLevel)](#deleteasyncsobject-accesslevel)**  


    Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

-   **[deleteImmediate(sobjects)](#deleteimmediatesobjects)**  


    Initiates requests to delete the external data that corresponds to the specified external object records. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

-   **[deleteImmediate(sobject)](#deleteimmediatesobject)**  


    Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

-   **[deleteImmediate(sobjects, accessLevel)](#deleteimmediatesobjects-accesslevel)**  


    Initiates requests to delete the external data that corresponds to the specified external object records. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

-   **[deleteImmediate(sobject, accessLevel)](#deleteimmediatesobject-accesslevel)**  


    Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

-   **[emptyRecycleBin(recordIds)](#emptyrecyclebinrecordids)**  


    Permanently deletes the specified records from the Recycle Bin.

-   **[emptyRecycleBin(obj)](#emptyrecyclebinobj)**  


    Permanently deletes the specified sObject from the Recycle Bin.

-   **[emptyRecycleBin(listOfSObjects)](#emptyrecyclebinlistofsobjects)**  


    Permanently deletes the specified sObjects from the Recycle Bin.

-   **[executeBatch(batchClassObject)](#executebatchbatchclassobject)**  


    Submits a batch Apex job for execution corresponding to the specified class.

-   **[executeBatch(batchClassObject, scope)](#executebatchbatchclassobject-scope)**  


    Submits a batch Apex job for execution using the specified class and scope.

-   **[getAsyncDeleteResult(deleteResult)](#getasyncdeleteresultdeleteresult)**  


    Retrieves the status of an asynchronous delete operation that’s identified by a `Database.DeleteResult` object.

-   **[getAsyncDeleteResult(asyncLocator)](#getasyncdeleteresultasynclocator)**  


    Retrieves the result of an asynchronous delete operation based on the result’s unique identifier.

-   **[getAsyncLocator(result)](#getasynclocatorresult)**  


    Returns the `asyncLocator` associated with the result of a specified asynchronous insert, update, or delete operation.

-   **[getAsyncSaveResult(saveResult)](#getasyncsaveresultsaveresult)**  


    Returns the status of an asynchronous insert or update operation that’s identified by a `Database.SaveResult` object.

-   **[getAsyncSaveResult(asyncLocator)](#getasyncsaveresultasynclocator)**  


    Returns the status of an asynchronous insert or update operation based on the unique identifier associated with each modification.

-   **[getCursor(query)](#getcursorquery)**  


    Creates a cursor when the specified SOQL query is executed.

-   **[getCursor(query, accessLevel)](#getcursorquery-accesslevel)**  


    Creates a cursor when the specified SOQL query is executed.

-   **[getCursorWithBinds(query, bindMap, accessLevel)](#getcursorwithbindsquery-bindmap-accesslevel)**  


    Creates a cursor when the specified SOQL query is executed.

-   **[getDeleted(sObjectType, startDate, endDate)](#getdeletedsobjecttype-startdate-enddate)**  


    Returns the list of individual records that have been deleted for an sObject type within the specified start and end dates and times and that are still in the Recycle Bin.

-   **[getPaginationCursor(query)](#getpaginationcursorquery)**  


    Creates a pagination cursor when the specified SOQL query is executed.

-   **[getPaginationCursor(query, accessLevel)](#getpaginationcursorquery-accesslevel)**  


    Creates a pagination cursor when the specified SOQL query is executed.

-   **[getPaginationCursorWithBinds(query, bindMap, accessLevel)](#getpaginationcursorwithbindsquery-bindmap-accesslevel)**  


    Creates a pagination cursor when the specified SOQL query is executed.

-   **[getQueryLocator(staticSoqlQueryResult)](#getquerylocatorstaticsoqlqueryresult)**  


    Creates a QueryLocator object used in batch Apex or Visualforce.

-   **[getQueryLocator(query)](#getquerylocatorquery)**  


    Creates a QueryLocator object used in batch Apex or Visualforce.

-   **[getQueryLocator(staticSoqlQueryResult, accessLevel)](#getquerylocatorstaticsoqlqueryresult-accesslevel)**  


    Creates a QueryLocator object used in batch Apex or Visualforce.

-   **[getQueryLocator(query, accessLevel)](#getquerylocatorquery-accesslevel)**  


    Creates a QueryLocator object used in batch Apex or Visualforce.

-   **[getQueryLocatorWithBinds(query, bindMap, accessLevel)](#getquerylocatorwithbindsquery-bindmap-accesslevel)**  


    Creates a QueryLocator object used in batch Apex or Visualforce. Bind variables in the query are resolved from the _bindMap_ Map parameter directly with the key, rather than from Apex code variables.

-   **[getUpdated(sobjectType, startDate, endDate)](#getupdatedsobjecttype-startdate-enddate)**  


    Returns the list of individual records that have been updated for an sObject type within the specified start and end dates and times.

-   **[insert(recordToInsert, allOrNone)](#insertrecordtoinsert-allornone)**  


    Adds an sObject, such as an individual account or contact, to your organization's data.

-   **[insert(recordsToInsert, allOrNone)](#insertrecordstoinsert-allornone)**  


    Adds one or more sObjects, such as individual accounts or contacts, to your organization’s data.

-   **[insert(recordToInsert, dmlOptions)](#insertrecordtoinsert-dmloptions)**  


    Adds an sObject, such as an individual account or contact, to your organization's data.

-   **[insert(recordsToInsert, dmlOptions)](#insertrecordstoinsert-dmloptions)**  


    Adds one or more sObjects, such as individual accounts or contacts, to your organization's data.

-   **[insert(recordToInsert, allOrNone, accessLevel)](#insertrecordtoinsert-allornone-accesslevel)**  


    Adds an sObject, such as an individual account or contact, to your organization's data.

-   **[insert(recordsToInsert, allOrNone, accessLevel)](#insertrecordstoinsert-allornone-accesslevel)**  


    Adds one or more sObjects, such as individual accounts or contacts, to your organization’s data.

-   **[insert(recordToInsert, dmlOptions, accessLevel)](#insertrecordtoinsert-dmloptions-accesslevel)**  


    Adds an sObject, such as an individual account or contact, to your organization's data.

-   **[insert(recordsToInsert, dmlOptions, accessLevel)](#insertrecordstoinsert-dmloptions-accesslevel)**  


    Adds one or more sObjects, such as individual accounts or contacts, to your organization's data.

-   **[insertAsync(sobjects, callback)](#insertasyncsobjects-callback)**  


    Initiates requests to add external object data to the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources. Allows referencing a callback class whose `processSave` method is called for each record after the remote operations are completed.

-   **[insertAsync(sobject, callback)](#insertasyncsobject-callback)**  


    Initiates a request to add external object data to the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processSave` method is called after the remote operation is completed.

-   **[insertAsync(sobjects)](#insertasyncsobjects)**  


    Initiates requests to add external object data to the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

-   **[insertAsync(sobject)](#insertasyncsobject)**  


    Initiates a request to add external object data to the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

-   **[insertAsync(sobjects, callback, accessLevel)](#insertasyncsobjects-callback-accesslevel)**  


    Initiates requests to add external object data to the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources. Allows referencing a callback class whose `processSave` method is called for each record after the remote operations are completed.

-   **[insertAsync(sobject, callback, accessLevel)](#insertasyncsobject-callback-accesslevel)**  


    Initiates a request to add external object data to the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processSave` method is called after the remote operation is completed.

-   **[insertAsync(sobjects, accessLevel)](#insertasyncsobjects-accesslevel)**  


    Initiates requests to add external object data to the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

-   **[insertAsync(sobject, accessLevel)](#insertasyncsobject-accesslevel)**  


    Initiates a request to add external object data to the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

-   **[insertImmediate(sobjects)](#insertimmediatesobjects)**  


    Initiates requests to add external object data to the relevant external systems. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

-   **[insertImmediate(sobject)](#insertimmediatesobject)**  


    Initiates a request to add external object data to the relevant external system. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

-   **[insertImmediate(sobjects, accessLevel)](#insertimmediatesobjects-accesslevel)**  


    Initiates requests to add external object data to the relevant external systems. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

-   **[insertImmediate(sobject, accessLevel)](#insertimmediatesobject-accesslevel)**  


    Initiates a request to add external object data to the relevant external system. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

-   **[merge(mergeToRecord, duplicateId)](#mergemergetorecord-duplicateid)**  


    Merges the duplicate record into the `mergeToRecord` sObject record of the same type, deleting the duplicate, and reparenting any related records. Merges only accounts, contacts, or leads.

-   **[merge(mergeToRecord, duplicateRecord)](#mergemergetorecord-duplicaterecord)**  


    Merges the duplicate sObject record into the `mergeToRecord` sObject record of the same type, deleting the duplicate, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateIds)](#mergemergetorecord-duplicateids)**  


    Merges up to two records of the same sObject type into the `mergeToRecord` sObject record, deleting the others, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateRecords)](#mergemergetorecord-duplicaterecords)**  


    Merges up to two records of the same object type into the `mergeToRecord` sObject record, deleting the others, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateId, allOrNone)](#mergemergetorecord-duplicateid-allornone)**  


    Merges the duplicate record into the `mergeToRecord` sObject record of the same type, optionally returning any errors, deleting the duplicate, and reparenting any related records. Merges only accounts, contacts, or leads.

-   **[merge(mergeToRecord, duplicateRecord, allOrNone)](#mergemergetorecord-duplicaterecord-allornone)**  


    Merges the duplicate sObject record into the `mergeToRecord` sObject of the same type, optionally returning any errors, deleting the duplicate, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateIds, allOrNone)](#mergemergetorecord-duplicateids-allornone)**  


    Merges up to two records of the same sObject type into the `mergeToRecord` sObject record, optionally returning any errors, deleting the duplicates, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateRecords, allOrNone)](#mergemergetorecord-duplicaterecords-allornone)**  


    Merges up to two records of the same object type into the `mergeToRecord` sObject record, optionally returning any errors, deleting the duplicates, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateId, accessLevel)](#mergemergetorecord-duplicateid-accesslevel)**  


    Merges the duplicate record into the `mergeToRecord` sObject record of the same type, deleting the duplicate, and reparenting any related records. Merges only accounts, contacts, or leads.

-   **[merge(mergeToRecord, duplicateRecord, accessLevel)](#mergemergetorecord-duplicaterecord-accesslevel)**  


    Merges the specified duplicate sObject record into the `mergeToRecord` sObject of the same type, deleting the duplicate, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateIds, accessLevel)](#mergemergetorecord-duplicateids-accesslevel)**  


    Merges up to two records of the same sObject type into the `mergeToRecord` sObject record, deleting the others, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateRecords, accessLevel)](#mergemergetorecord-duplicaterecords-accesslevel)**  


    Merges up to two records of the same object type into the `mergeToRecord` sObject record, deleting the others, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateId, allOrNone, accessLevel)](#mergemergetorecord-duplicateid-allornone-accesslevel)**  


    Merges the duplicate record into the `mergeToRecord` sObject record of the same type, optionally returning any errors, deleting the duplicate, and reparenting any related records. Merges only accounts, contacts, or leads.

-   **[merge(mergeToRecord, duplicateRecord, allOrNone, accessLevel)](#mergemergetorecord-duplicaterecord-allornone-accesslevel)**  


    Merges the duplicate sObject record into the `mergeToRecord` sObject record of the same type, optionally returning any errors, deleting the duplicate, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateIds, allOrNone, accessLevel)](#mergemergetorecord-duplicateids-allornone-accesslevel)**  


    Merges up to two records of the same sObject type into the `mergeToRecord` sObject record, optionally returning any errors, deleting the duplicates, and reparenting any related records.

-   **[merge(mergeToRecord, duplicateRecords, allOrNone, accessLevel)](#mergemergetorecord-duplicaterecords-allornone-accesslevel)**  


    Merges up to two records of the same object type into the `mergeToRecord` sObject record, optionally returning any errors, deleting the duplicates, and reparenting any related records.

-   **[query(queryString)](#queryquerystring)**  


    Creates a dynamic SOQL query at runtime.

-   **[query(queryString, accessLevel)](#queryquerystring-accesslevel)**  


    Creates a dynamic SOQL query at runtime.

-   **[queryWithBinds(queryString, bindMap, accessLevel)](#querywithbindsquerystring-bindmap-accesslevel)**  


    Creates a dynamic SOQL query at runtime. Bind variables in the query are resolved from the _bindMap_ Map parameter directly with the key, rather than from Apex code variables.

-   **[releaseSavepoint(databaseSavepoint)](#releasesavepointdatabasesavepoint)**  


    Releases a given savepoint. All savepoints that are subsequent to the given one are also released.

-   **[rollback(databaseSavepoint)](#rollbackdatabasesavepoint)**  


    Restores the database to the state specified by the savepoint variable. Any emails submitted since the last savepoint are also rolled back and not sent.

-   **[setSavepoint()](#setsavepoint)**  


    Returns a savepoint variable that can be stored as a local variable, then used with the `rollback` method to restore the database to that point.

-   **[undelete(recordToUndelete, allOrNone)](#undeleterecordtoundelete-allornone)**  


    Restores an existing sObject record, such as an individual account or contact, from your organization's Recycle Bin.

-   **[undelete(recordsToUndelete, allOrNone)](#undeleterecordstoundelete-allornone)**  


    Restores one or more existing sObject records, such as individual accounts or contacts, from your organization’s Recycle Bin.

-   **[undelete(recordID, allOrNone)](#undeleterecordid-allornone)**  


    Restores an existing sObject record, such as an individual account or contact, from your organization's Recycle Bin.

-   **[undelete(recordIDs, allOrNone)](#undeleterecordids-allornone)**  


    Restores one or more existing sObject records, such as individual accounts or contacts, from your organization’s Recycle Bin.

-   **[undelete(recordToUndelete, allOrNone, accessLevel)](#undeleterecordtoundelete-allornone-accesslevel)**  


    Restores an existing sObject record, such as an individual account or contact, from your organization's Recycle Bin.

-   **[undelete(recordsToUndelete, allOrNone, accessLevel)](#undeleterecordstoundelete-allornone-accesslevel)**  


    Restores one or more existing sObject records, such as individual accounts or contacts, from your organization’s Recycle Bin.

-   **[undelete(recordID, allOrNone, accessLevel)](#undeleterecordid-allornone-accesslevel)**  


    Restores an existing sObject record, such as an individual account or contact, from your organization's Recycle Bin.

-   **[undelete(recordIDs, allOrNone, accessLevel)](#undeleterecordids-allornone-accesslevel)**  


    Restores one or more existing sObject records, such as individual accounts or contacts, from your organization’s Recycle Bin.

-   **[update(recordToUpdate, allOrNone)](#updaterecordtoupdate-allornone)**  


    Modifies an existing sObject record, such as an individual account or contact, in your organization's data.

-   **[update(recordsToUpdate, allOrNone)](#updaterecordstoupdate-allornone)**  


    Modifies one or more existing sObject records, such as individual accounts or contacts, in your organization’s data.

-   **[update(recordToUpdate, dmlOptions)](#updaterecordtoupdate-dmloptions)**  


    Modifies an existing sObject record, such as an individual account or contact, in your organization's data.

-   **[update(recordsToUpdate, dmlOptions)](#updaterecordstoupdate-dmloptions)**  


    Modifies one or more existing sObject records, such as individual accounts or contacts, in your organization’s data.

-   **[update(recordToUpdate, allOrNone, accessLevel)](#updaterecordtoupdate-allornone-accesslevel)**  


    Modifies an existing sObject record, such as an individual account or contact, in your organization's data.

-   **[update(recordsToUpdate, allOrNone, accessLevel)](#updaterecordstoupdate-allornone-accesslevel)**  


    Modifies one or more existing sObject records, such as individual accounts or contacts, in your organization’s data.

-   **[update(recordToUpdate, dmlOptions, accessLevel)](#updaterecordtoupdate-dmloptions-accesslevel)**  


    Modifies an existing sObject record, such as an individual account or contact, in your organization's data.

-   **[update(recordsToUpdate, dmlOptions, accessLevel)](#updaterecordstoupdate-dmloptions-accesslevel)**  


    Modifies one or more existing sObject records, such as individual accounts or contacts, in your organization’s data.

-   **[upsert(recordToUpsert, externalIdField, allOrNone)](#upsertrecordtoupsert-externalidfield-allornone)**  


    Creates a new sObject record or updates an existing sObject record within a single statement, using a specified field to determine the presence of existing objects, or the ID field if no field is specified.

-   **[upsert(recordsToUpsert, externalIdField, allOrNone)](#upsertrecordstoupsert-externalidfield-allornone)**  


    Creates new sObject records or updates existing sObject records within a single statement, using a specified field to determine the presence of existing objects, or the ID field if no field is specified.

-   **[upsert(recordToUpsert, externalIdField, allOrNone, accessLevel)](#upsertrecordtoupsert-externalidfield-allornone-accesslevel)**  


    Creates a new sObject record or updates an existing sObject record within a single statement, using a specified field to determine the presence of existing objects, or the ID field if no field is specified.

-   **[upsert(recordsToUpsert, externalIdField, allOrNone, accessLevel)](#upsertrecordstoupsert-externalidfield-allornone-accesslevel)**  


    Creates new sObject records or updates existing sObject records within a single statement, using a specified field to determine the presence of existing objects, or the ID field if no field is specified.

-   **[updateAsync(sobjects, callback)](#updateasyncsobjects-callback)**  


    Initiates requests to update external object data on the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources. Allows referencing a callback class whose `processSave` method is called for each record after the remote operations are completed.

-   **[updateAsync(sobject, callback)](#updateasyncsobject-callback)**  


    Initiates a request to update external object data on the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processSave` method is called after the remote operation is completed.

-   **[updateAsync(sobjects)](#updateasyncsobjects)**  


    Initiates requests to update external object data on the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

-   **[updateAsync(sobject)](#updateasyncsobject)**  


    Initiates a request to update external object data on the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

-   **[updateAsync(sobjects, callback, accessLevel)](#updateasyncsobjects-callback-accesslevel)**  


    Initiates requests to update external object data on the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources. Allows referencing a callback class whose `processSave` method is called for each record after the remote operations are completed.

-   **[updateAsync(sobject, callback, accessLevel)](#updateasyncsobject-callback-accesslevel)**  


    Initiates a request to update external object data on the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processSave` method is called after the remote operation is completed.

-   **[updateAsync(sobjects, accessLevel)](#updateasyncsobjects-accesslevel)**  


    Initiates requests to update external object data on the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

-   **[updateAsync(sobject, accessLevel)](#updateasyncsobject-accesslevel)**  


    Initiates a request to update external object data on the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

-   **[updateImmediate(sobjects)](#updateimmediatesobjects)**  


    Initiates requests to update external object data on the relevant external systems. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

-   **[updateImmediate(sobject)](#updateimmediatesobject)**  


    Initiates a request to update external object data on the relevant external system. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

-   **[updateImmediate(sobjects, accessLevel)](#updateimmediatesobjects-accesslevel)**  


    Initiates requests to update external object data on the relevant external systems. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

-   **[updateImmediate(sobject, accessLevel)](#updateimmediatesobject-accesslevel)**  


    Initiates a request to update external object data on the relevant external system. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.


### `convertLead(leadToConvert, accessLevel)`

Converts a lead into an account and contact, and, optionally, an opportunity.

#### Signature

`public static Database.LeadConvertResult convertLead(Database.LeadConvert leadToConvert, System.AccessLevel accessLevel)`



#### Parameters

-   **_leadToConvert_**:

    Type: [Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### `convertLead(leadsToConvert, accessLevel)`

Converts a list of LeadConvert objects into accounts and contacts, and, optionally, opportunities.

#### Signature

`public static List<Database.LeadConvertResult> convertLead(List<Database.LeadConvert> leadConverts, System.AccessLevel accessLevel)`



#### Parameters

-   **_leadsToConvert_**:

    Type: List\<[Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)\>

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)>

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### `convertLead(leadToConvert, allOrNone)`

Converts a lead into an account and contact, as well as (optionally) an opportunity.

#### Signature

`public static Database.LeadConvertResult convertLead(Database.LeadConvert leadToConvert, Boolean allOrNone)`





#### Parameters

-   **_leadToConvert_**:

    Type: [Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### `convertLead(leadsToConvert, allOrNone)`

Converts a list of LeadConvert objects into accounts and contacts, as well as (optionally) opportunities.

#### Signature

`public static Database.LeadConvertResult[] convertLead(Database.LeadConvert[] leadsToConvert, Boolean allOrNone)`





#### Parameters

-   **_leadsToConvert_**:

    Type: [Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)[]

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)[]

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### `convertLead(leadToConvert, dmlOptions)`

Converts a lead into an account and contact, as well as (optionally) an opportunity.

#### Signature

`public static Database.LeadConvertResult convertLead(Database.LeadConvert leadToConvert, Database.DMLOptions dmlOptions)`



#### Parameters

-   **_leadToConvert_**:

    Type: [Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.


#### Return Value

Type: [Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### `convertLead(leadsToConvert, dmlOptions)`

Converts a list of LeadConvert objects into accounts and contacts, as well as (optionally) opportunities.

#### Signature

`public static List<Database.LeadConvertResult> convertLead(List<Database.LeadConvert> leadsToConvert, Database.DMLOptions dmlOptions)`



#### Parameters

-   **_leadsToConvert_**:

    Type: List\<[Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)\>

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.


#### Return Value

Type: List\<[Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)>

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### `convertLead(leadToConvert, allOrNone, accessLevel)`

Converts a lead into an account and contact, as well as (optionally) an opportunity.

#### Signature

`public static Database.LeadConvertResult convertLead(Database.LeadConvert leadToConvert, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_leadToConvert_**:

    Type: [Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### `convertLead(leadsToConvert, allOrNone, accessLevel)`

Converts a list of LeadConvert objects into accounts and contacts, as well as (optionally) opportunities.

#### Signature

`public static List<Database.LeadConvertResult> convertLead(List<Database.LeadConvert> leadsToConvert, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_leadsToConvert_**:

    Type: List\<[Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)\>

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)>

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### `convertLead(leadToConvert, dmlOptions, accessLevel)`

Converts a lead into an account and contact, as well as (optionally) an opportunity.

#### Signature

`public static Database.LeadConvertResult convertLead(Database.LeadConvert leadToConvert, Database.DMLOptions dmlOptions, System.AccessLevel accessLevel)`



#### Parameters

-   **_leadToConvert_**:

    Type: [Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### `convertLead(leadsToConvert, dmlOptions, accessLevel)`

Converts a list of LeadConvert objects into accounts and contacts, as well as (optionally) opportunities.

#### Signature

`public static List<Database.LeadConvertResult> convertLead(List<Database.LeadConvert> leadsToConvert, Database.DMLOptions dmlOptions, System.AccessLevel accessLevel)`



#### Parameters

-   **_leadsToConvert_**:

    Type: List\<[Database.LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvert/apex-dml-convertlead.md#leadconvert-class)\>

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.LeadConvertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md#leadconvertresult-class)>

#### Usage

We recommend passing a maximum of 100 `LeadConvert` objects to the `convertLead` method. Including more than 100 objects per call can result in Apex governor limit errors.

Each executed `convertLead` method counts against the governor limit for DML statements.

### countQuery(query)

Returns the number of records that a dynamic SOQL query would return when executed.

#### Signature

`public static Integer countQuery(String query)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

For more information, see [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.html).

Each executed `countQuery` method counts against the governor limit for SOQL queries.

#### Example


```apex
String QueryString = 
    'SELECT count() FROM Account'; 
Integer i = 
    Database.countQuery(QueryString);
```

### `countQuery(query, accessLevel)`

Returns the number of records that a dynamic SOQL query would return when executed.

#### Signature

`public static Integer countQuery(String query, System.AccessLevel accessLevel)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

For more information, see [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.html).

Each executed `countQuery` method counts against the governor limit for SOQL queries.

### `countQueryWithBinds(query, bindMap, accessLevel)`

Returns the number of records that a dynamic SOQL query would return when executed. Bind variables in the query are resolved from the _bindMap_ Map parameter directly with the key, rather than from Apex code variables.

#### Signature

`public static Integer countQueryWithBinds(String query, Map<String, Object> bindMap, System.AccessLevel accessLevel)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    SOQL query that includes Apex bind variables preceded by a colon. All bind variables must have a key in the _bindMap_ Map.

-   **_bindMap_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class), Object\> A map that contains keys for each bind variable specified in the SOQL _queryString_ and its value. The keys can’t be null or duplicates, and the values can’t be null or empty strings.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced.


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

For more information, see [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.html).

Each executed `countQueryWithBinds` method counts against the governor limit for SOQL queries.

#### Example

In this example, the SOQL query uses a bind variable for an Account name. Its value (`Acme Inc.`) is passed in to the method using the _nameBind_ Map. The `accountName` variable isn't (and doesn’t have to be) in scope when the query is executed within the method.


```apex
public static Integer simpleBindingSoqlQuery(Map<String, Object> bindParams) {
    String queryString =
        'SELECT count() ' +
        'FROM Account ' +
        'WHERE name = :name';
    return Database.countQueryWithBinds(
        queryString,
        bindParams,
        AccessLevel.USER_MODE
    );
}

String accountName = 'Acme Inc.';
Map<String, Object> nameBind = new Map<String, Object>{'name' => accountName};
Integer acctCount = simpleBindingSoqlQuery(nameBind);
System.debug(acctCount);
```

### delete(recordToDelete, allOrNone)

Deletes an existing sObject record, such as an individual account or contact, from your organization's data.

#### Signature

`public static Database.DeleteResult delete(SObject recordToDelete, Boolean allOrNone)`





#### Parameters

-   **_recordToDelete_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

#### Usage

`delete` is analogous to the `delete()` statement in the SOAP API.

Each executed `delete` method counts against the governor limit for DML statements.

### delete(recordsToDelete, allOrNone)

Deletes a list of existing sObject records, such as individual accounts or contacts, from your organization’s data.

#### Signature

`public static Database.DeleteResult[] delete(SObject[] recordsToDelete, Boolean allOrNone)`





#### Parameters

-   **_recordsToDelete_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)[]

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)[]

#### Usage

`delete` is analogous to the `delete()` statement in the SOAP API.

Each executed `delete` method counts against the governor limit for DML statements.

#### Example

The following example deletes an account named 'DotCom':


```apex
Account[] doomedAccts = [SELECT Id, Name FROM Account WHERE Name = 'DotCom' WITH USER_MODE]; 
Database.DeleteResult[] DR_Dels = Database.delete(doomedAccts, AccessLevel.USER_MODE);

```

### delete(recordID, allOrNone)

Deletes existing sObject records, such as individual accounts or contacts, from your organization’s data.

#### Signature

`public static Database.DeleteResult delete(ID recordID, Boolean allOrNone)`





#### Parameters

-   **_recordID_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

#### Usage

`delete` is analogous to the `delete()` statement in the SOAP API.

Each executed `delete` method counts against the governor limit for DML statements.

To delete a share object record for a custom object, you must pass an _sObject_ instead of a _recordID_. The _recordID_ parameter isn't supported for share objects for custom objects.

### delete(recordIDs, allOrNone)

Deletes a list of existing sObject records, such as individual accounts or contacts, from your organization’s data.

#### Signature

`public static Database.DeleteResult[] delete(ID[] recordIDs, Boolean allOrNone)`





#### Parameters

-   **_recordIDs_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)[]

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)[]

#### Usage

`delete` is analogous to the `delete()` statement in the SOAP API.

Each executed `delete` method counts against the governor limit for DML statements.

To delete a share object record for a custom object, you must pass an _sObject_ instead of a _recordID_. The _recordID_ parameter isn't supported for share objects for custom objects.

### `delete(recordToDelete, allOrNone, accessLevel)`

Deletes an existing sObject record, such as an individual account or contact, from your organization's data.

#### Signature

`public static Database.DeleteResult delete(SObject recordToDelete, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordToDelete_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

#### Usage

`delete` is analogous to the `delete()` statement in the SOAP API.

Each executed `delete` method counts against the governor limit for DML statements.

### `delete(recordsToDelete, allOrNone, accessLevel)`

Deletes a list of existing sObject records, such as individual accounts or contacts, from your organization’s data.

#### Signature

`public static List<Database.DeleteResult> delete(List<SObject> recordsToDelete, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordsToDelete_**:

    Type: List\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)>

#### Usage

`delete` is analogous to the `delete()` statement in the SOAP API.

Each executed `delete` method counts against the governor limit for DML statements.

### `delete(recordID, allOrNone, accessLevel)`

Deletes existing sObject records, such as individual accounts or contacts, from your organization’s data.

#### Signature

`public static Database.DeleteResult delete(Id recordID, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordID_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

#### Usage

`delete` is analogous to the `delete()` statement in the SOAP API.

Each executed `delete` method counts against the governor limit for DML statements.

To delete a share object record for a custom object, you must pass an _sObject_ instead of a _recordID_. The _recordID_ parameter isn't supported for share objects for custom objects.

### `delete(recordIDs, allOrNone, accessLevel)`

Deletes a list of existing sObject records, such as individual accounts or contacts, from your organization’s data.

#### Signature

`public static List<Database.DeleteResult> delete(List<Id> recordIDs, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordIDs_**:

    Type: List\<[ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\>

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)>

#### Usage

`delete` is analogous to the `delete()` statement in the SOAP API.

Each executed `delete` method counts against the governor limit for DML statements.

To delete a share object record for a custom object, you must pass an _sObject_ instead of a _recordID_. The _recordID_ parameter isn't supported for share objects for custom objects.

### deleteAsync(sobjects, callback)

Initiates requests to delete the external data that corresponds to the specified external object records. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processDelete` method is called for each record after deletion.

#### Signature

`public static List<Database.DeleteResult> deleteAsync(List<SObject> sobjects, DataSource.AsyncDeleteCallback callback)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to delete.

-   **_callback_**:

    Type: [DataSource.AsyncDeleteCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncdeletecallback/apex-class-datasource-asyncdeletecallback.md#asyncdeletecallback-class)

    The callback that contains the state in the originating context and an action (the `processDelete` method) that is executed after the insert operation is completed. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncDeleteCallback`.


#### Return Value

Type: List\<[Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)>

Status results for the delete operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncDeleteResult()`.

### deleteAsync(sobject, callback)

Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processDelete` method is called after deletion.

#### Signature

`public static Database.DeleteResult deleteAsync(SObject sobject, DataSource.AsyncDeleteCallback callback)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) The external object record to delete.

-   **_callback_**:

    Type: [DataSource.AsyncDeleteCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncdeletecallback/apex-class-datasource-asyncdeletecallback.md#asyncdeletecallback-class)

    The callback that contains the state in the originating context and an action (the `processDelete` method) that is executed after the insert operation is completed. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncDeleteCallback`.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

Status result for the delete operation. The result corresponds to the record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncDeleteResult()`.

### deleteAsync(sobjects)

Initiates requests to delete the external data that corresponds to the specified external object records. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

#### Signature

`public static List<Database.DeleteResult> deleteAsync(List<SObject> sobjects)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to delete.


#### Return Value

Type: List\<[Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)>

Status results for the delete operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncDeleteResult()`.

### deleteAsync(sobject)

Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

#### Signature

`public static Database.DeleteResult deleteAsync(SObject sobject)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The external object record to delete.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

Status result for the delete operation. The result corresponds to the record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncDeleteResult()`.

### deleteAsync(sobjects, callback, accessLevel)

Initiates requests to delete the external data that corresponds to the specified external object records. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processDelete` method is called for each record after deletion.

#### Signature

`public static List<Database.DeleteResult> deleteAsync(List<SObject> sobjects, DataSource.AsyncDeleteCallback callback, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to delete.

-   **_callback_**:

    Type: [DataSource.AsyncDeleteCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncdeletecallback/apex-class-datasource-asyncdeletecallback.md#asyncdeletecallback-class)

    The callback that contains the state in the originating context and an action (the `processDelete` method) that is executed after the insert operation is completed. The execution is in system mode regardless of the `accessLevel` parameter. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncDeleteCallback`.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)>

Status results for the delete operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncDeleteResult()`.

### deleteAsync(sobject, callback, accessLevel)

Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processDelete` method is called after deletion.

#### Signature

`public static Database.DeleteResult deleteAsync(SObject sobject, DataSource.AsyncDeleteCallback callback, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) The external object record to delete.

-   **_callback_**:

    Type: [DataSource.AsyncDeleteCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncdeletecallback/apex-class-datasource-asyncdeletecallback.md#asyncdeletecallback-class)

    The callback that contains the state in the originating context and an action (the `processDelete` method) that is executed after the insert operation is completed. The execution is in system mode regardless of the `accessLevel` parameter. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncDeleteCallback`.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

Status result for the delete operation. The result corresponds to the record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncDeleteResult()`.

### deleteAsync(sobjects, accessLevel)

Initiates requests to delete the external data that corresponds to the specified external object records. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

#### Signature

`public static List<Database.DeleteResult> deleteAsync(List<SObject> sobjects, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to delete.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)>

Status results for the delete operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncDeleteResult()`.

### deleteAsync(sobject, accessLevel)

Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

#### Signature

`public static Database.DeleteResult deleteAsync(SObject sobject, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The external object record to delete.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

Status result for the delete operation. The result corresponds to the record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncDeleteResult()`.

### deleteImmediate(sobjects)

Initiates requests to delete the external data that corresponds to the specified external object records. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

#### Signature

`public static List<Database.DeleteResult> deleteImmediate(List<SObject> sobjects)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to delete.


#### Return Value

Type: List\<[Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)>

Status results for the delete operation.

#### Usage

The batch limit for big objects using `deleteImmediate()` is 50,000 records at once.

### deleteImmediate(sobject)

Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

#### Signature

`public static Database.DeleteResult deleteImmediate(SObject sobject)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The external object record to delete.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

Status result for the delete operation.

### `deleteImmediate(sobjects, accessLevel)`

Initiates requests to delete the external data that corresponds to the specified external object records. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

#### Signature

`public static List<Database.DeleteResult> deleteImmediate(List<SObject> sobjects, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to delete.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)>

Status results for the delete operation.

#### Usage

The batch limit for big objects using `deleteImmediate()` is 50,000 records at once.

### `deleteImmediate(sobject, accessLevel)`

Initiates a request to delete the external data that corresponds to the specified external object record. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

#### Signature

`public static Database.DeleteResult deleteImmediate(SObject sobject, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The external object record to delete.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

Status result for the delete operation.

### emptyRecycleBin(recordIds)

Permanently deletes the specified records from the Recycle Bin.

#### Signature

`public static Database.EmptyRecycleBinResult[] emptyRecycleBin(ID [] recordIds)`



#### Parameters

-   **_recordIds_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)[]


#### Return Value

Type: [Database.EmptyRecycleBinResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/emptyrecyclebinresult/apex-methods-system-database-emptyrecyclebinresult.md#emptyrecyclebinresult-class)[]

#### Usage

Note the following:

-   After records are deleted using this method, they cannot be undeleted.
-   Only 10,000 records can be specified for deletion.
-   Logged in users can delete any record that they can query in their Recycle Bin, or the recycle bins of any subordinates. If logged in users have “Modify All Data” permission, they can query and delete records from any Recycle Bin in the organization.
-   Cascade delete record IDs should not be included in the list of IDs; otherwise an error occurs. For example, if an account record is deleted, all related contacts, opportunities, contracts, and so on are also deleted. Only include the Id of the top-level account. All related records are automatically removed.
-   Deleted items are added to the number of items processed by a DML statement, and the method call is added to the total number of DML statements issued. Each executed `emptyRecycleBin` method counts against the governor limit for DML statements.

### emptyRecycleBin(obj)

Permanently deletes the specified sObject from the Recycle Bin.

#### Signature

`public static Database.EmptyRecycleBinResult emptyRecycleBin(sObject obj)`



#### Parameters

-   **_obj_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)


#### Return Value

Type: [Database.EmptyRecycleBinResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/emptyrecyclebinresult/apex-methods-system-database-emptyrecyclebinresult.md#emptyrecyclebinresult-class)

#### Usage

Note the following:

-   After an sObject is deleted using this method, it cannot be undeleted.
-   Only 10,000 sObjects can be specified for deletion.
-   The logged-in user can delete any sObject (that can be queried) in their Recycle Bin, or the recycle bins of any subordinates. If the logged-in user has “Modify All Data” permission, they can query and delete sObjects from any Recycle Bin in the organization.
-   Do not include an sObject that was deleted due to a cascade delete; otherwise an error occurs. For example, if an account is deleted, all related contacts, opportunities, contracts, and so on are also deleted. Only include sObjects of the top-level account. All related sObjects are automatically removed.

### emptyRecycleBin(listOfSObjects)

Permanently deletes the specified sObjects from the Recycle Bin.

#### Signature

`public static Database.EmptyRecycleBinResult[] emptyRecycleBin(sObject[] listOfSObjects)`



#### Parameters

-   **_listOfSObjects_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)[]


#### Return Value

Type: [Database.EmptyRecycleBinResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/emptyrecyclebinresult/apex-methods-system-database-emptyrecyclebinresult.md#emptyrecyclebinresult-class)[]

#### Usage

Note the following:

-   After an sObject is deleted using this method, it cannot be undeleted.
-   Only 10,000 sObjects can be specified for deletion.
-   The logged-in user can delete any sObject (that can be queried) in their Recycle Bin, or the recycle bins of any subordinates. If the logged-in user has “Modify All Data” permission, they can query and delete sObjects from any Recycle Bin in the organization.
-   Do not include an sObject that was deleted due to a cascade delete; otherwise an error occurs. For example, if an account is deleted, all related contacts, opportunities, contracts, and so on are also deleted. Only include sObjects of the top-level account. All related sObjects are automatically removed.

### executeBatch(batchClassObject)

Submits a batch Apex job for execution corresponding to the specified class.

#### Signature

`public static ID executeBatch(Object batchClassObject)`



#### Parameters

-   **_batchClassObject_**:

    Type:

    Object An instance of a class that implements the [Database.Batchable interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/batchable/apex-interface-database-batchable.md#batchable-interface).


#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

The ID of the new batch job (AsyncApexJob).

#### Usage

When calling this method, Salesforce chunks the records returned by the `start` method of the batch class into batches of 200, and then passes each batch to the `execute` method. Apex governor limits are reset for each execution of `execute`.

For more information, see [Using Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html).

#### Versioned Behavior Changes

If the `executeBatch` call fails to acquire an Apex flex queue lock:

-   In API version 52.0 and later, the call throws a [`System.AsyncException`.](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md)
-   In API version 51.0 and earlier, the call returns an empty ID, "000000000000000", instead of throwing an exception.

### executeBatch(batchClassObject, scope)

Submits a batch Apex job for execution using the specified class and scope.

#### Signature

`public static ID executeBatch(Object batchClassObject, Integer scope)`



#### Parameters

-   **_batchClassObject_**:

    Type:

    Object An instance of a class that implements the [Database.Batchable interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/batchable/apex-interface-database-batchable.md#batchable-interface).

-   **_scope_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    Number of records to be passed into

    the `execute` method for batch processing.


#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

The ID of the new batch job (AsyncApexJob).

#### Usage

The value for _scope_ must be greater than 0.

If the `start` method of the batch class returns a `Database.QueryLocator,` the scope parameter of `Database.executeBatch` can have a maximum value of 2,000. If set to a higher value, Salesforce chunks the records returned by the `QueryLocator` into smaller batches of up to 200 records. If the `start` method of the batch class returns an iterable, the scope parameter value has no upper limit; however, if you use a very high number, you could run into other limits.

Apex governor limits are reset for each execution of `execute`.

For more information, see [Using Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html).

#### Versioned Behavior Changes

If the `executeBatch` call fails to acquire an Apex flex queue lock:

-   In API version 52.0 and later, the call throws a [`System.AsyncException`.](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md)
-   In API version 51.0 and earlier, the call returns an empty ID, "000000000000000", instead of throwing an exception.

### getAsyncDeleteResult(deleteResult)

Retrieves the status of an asynchronous delete operation that’s identified by a `Database.DeleteResult` object.

#### Signature

`public static Database.DeleteResult getAsyncDeleteResult(Database.DeleteResult deleteResult)`



#### Parameters

-   **_deleteResult_**:

    Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

    The result record for the delete operation being retrieved.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

The result of a completed asynchronous delete of a record or records.

### getAsyncDeleteResult(asyncLocator)

Retrieves the result of an asynchronous delete operation based on the result’s unique identifier.

#### Signature

`public static Database.DeleteResult getAsyncDeleteResult(String asyncLocator)`



#### Parameters

-   **_asyncLocator_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The unique identifier associated with the result of an asynchronous operation.


#### Return Value

Type: [Database.DeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/deleteresult/apex-methods-system-database-deleteresult.md#deleteresult-class)

The result of a completed asynchronous delete of a record or records.

### getAsyncLocator(result)

Returns the `asyncLocator` associated with the result of a specified asynchronous insert, update, or delete operation.

#### Signature

`public static String getAsyncLocator(Object result)`



#### Parameters

-   **_result_**:

    Type: Object

    The saved result of an asynchronous insert, update, or delete operation. The result object can be of type `Database.SaveResult` or `Database.DeleteResult`.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

The unique identifier associated with the result of the specified operation.

### getAsyncSaveResult(saveResult)

Returns the status of an asynchronous insert or update operation that’s identified by a `Database.SaveResult` object.

#### Signature

`public static Database.SaveResult getAsyncSaveResult(Database.SaveResult saveResult)`



#### Parameters

-   **_saveResult_**:

    Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

    The result record for the insert or update operation being retrieved.


#### Return Value

[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

The result of a completed asynchronous operation on a record or records.

### getAsyncSaveResult(asyncLocator)

Returns the status of an asynchronous insert or update operation based on the unique identifier associated with each modification.

#### Signature

`public static Database.SaveResult getAsyncSaveResult(String asyncLocator)`



#### Parameters

-   **_asyncLocator_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The unique identifier associated with the result of an asynchronous operation.


#### Return Value

[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

The result of a completed asynchronous operation on a record or records.

### `getCursor(query)`

Creates a cursor when the specified SOQL query is executed.

#### Signature

`public static Database.Cursor getCursor(String query)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The SOQL query to be run.


#### Return Value

Type: [Database.Cursor](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/cursor/apex-class-database-cursor.md#cursor-class)

### `getCursor(query, accessLevel)`

Creates a cursor when the specified SOQL query is executed.

#### Signature

`public static Database.Cursor getCursor(String query, Object accessLevel)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The SOQL query to be run.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.Cursor](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/cursor/apex-class-database-cursor.md#cursor-class)

### `getCursorWithBinds(query, bindMap, accessLevel)`

Creates a cursor when the specified SOQL query is executed.

#### Signature

`public static Database.Cursor getCursorWithBinds(String query, Map bindMap, Object accessLevel)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The SOQL query to be run.

-   **_bindMap_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)

    A map that contains placeholder keys for each bind variable specified in the SOQL query string and its value.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.Cursor](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/cursor/apex-class-database-cursor.md#cursor-class)

### getDeleted(sObjectType, startDate, endDate)

Returns the list of individual records that have been deleted for an sObject type within the specified start and end dates and times and that are still in the Recycle Bin.

#### Signature

`public static Database.GetDeletedResult getDeleted(String sObjectType, Datetime startDate, Datetime endDate)`



#### Parameters

-   **_sObjectType_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The _sObjectType_ argument is the sObject type name for which to get the deleted records, such as account or merchandise__c.

-   **_startDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

    Start date and time of the deleted records time window.

-   **_endDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

    End date and time of the deleted records time window.


#### Return Value

Type: [Database.GetDeletedResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/getdeletedresult/apex-class-database-getdeletedresult.md#getdeletedresult-class)

#### Usage

Because the Recycle Bin holds records up to 15 days, results are returned for no more than 15 days previous to the day the call is executed (or earlier if an administrator has purged the Recycle Bin).

#### Example


```apex
Database.GetDeletedResult r =
 Database.getDeleted(
  'Merchandise__c',
  Datetime.now().addHours(-1),
  Datetime.now());
```

### `getPaginationCursor(query)`

Creates a pagination cursor when the specified SOQL query is executed.

#### Signature

`public static Database.PaginationCursor getPaginationCursor(String query)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The SOQL query to be run.


#### Return Value

Type: [Database.PaginationCursor](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/paginationcursor/apex-class-database-paginationcursor.md#paginationcursor-class)

### `getPaginationCursor(query, accessLevel)`

Creates a pagination cursor when the specified SOQL query is executed.

#### Signature

`public static Database.PaginationCursor getPaginationCursor(String query, Object accessLevel)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The SOQL query to be run.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.PaginationCursor](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/paginationcursor/apex-class-database-paginationcursor.md#paginationcursor-class)

### `getPaginationCursorWithBinds(query, bindMap, accessLevel)`

Creates a pagination cursor when the specified SOQL query is executed.

#### Signature

`public static Database.PaginationCursor getPaginationCursorWithBinds(String query, Map bindMap, Object accessLevel)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The SOQL query to be run.

-   **_bindMap_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)

    A map that contains placeholder keys for each bind variable specified in the SOQL query string and its value.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.PaginationCursor](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/paginationcursor/apex-class-database-paginationcursor.md#paginationcursor-class)

### getQueryLocator(staticSoqlQueryResult)

Creates a QueryLocator object used in batch Apex or Visualforce.

#### Signature

`public static Database. QueryLocator getQueryLocator(sObject [] staticSoqlQueryResult)`



#### Parameters

-   **_staticSoqlQueryResult_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) []

    The _staticSoqlQueryResult_ parameter must be a static, inline SOQL query.


#### Return Value

Type: [Database.QueryLocator](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/querylocator/apex-methods-system-database-batch.md#querylocator-class)

#### Usage

You can't use `getQueryLocator` with any query that contains an [aggregate function](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-agg-fns.html).

Each executed `getQueryLocator` method counts against the governor limit of 10,000 total records retrieved and the total number of SOQL queries issued.

For more information, see [Understanding Apex Managed Sharing](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-bulk-sharing.html), and [IdeaStandardSetController Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/ideastandardsetcontroller/apex-pages-ideastandardsetcontroller.md#ideastandardsetcontroller-class).

### getQueryLocator(query)

Creates a QueryLocator object used in batch Apex or Visualforce.

#### Signature

`public static Database.QueryLocator getQueryLocator(String query)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Database.QueryLocator](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/querylocator/apex-methods-system-database-batch.md#querylocator-class)

#### Usage

You can't use `getQueryLocator` with any query that contains an [aggregate function](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-agg-fns.html).

Each executed `getQueryLocator` method counts against the governor limit of 10,000 total records retrieved and the total number of SOQL queries issued.

For more information, see [Understanding Apex Managed Sharing](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-bulk-sharing.html), and [StandardSetController Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/standardsetcontroller/apex-pages-standardsetcontroller.md#standardsetcontroller-class).

### getQueryLocator(staticSoqlQueryResult, accessLevel)

Creates a QueryLocator object used in batch Apex or Visualforce.

#### Signature

`public static Database.QueryLocator getQueryLocator(sObject [] staticSoqlQueryResult, System.AccessLevel accessLevel)`



#### Parameters

-   **_staticSoqlQueryResult_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) []

    The _staticSoqlQueryResult_ parameter must be a static, inline SOQL query.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.QueryLocator](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/querylocator/apex-methods-system-database-batch.md#querylocator-class)

#### Usage

The access level is evaluated only when the `QueryLocator` is created. A `QueryLocator` can be long lived, such as when used in a batch. We don’t reevaluate the object and field-level security with each iteration of the `QueryLocator`. As a result, if you specify user mode, and then change the security settings after the `QueryLocator` is created, the new settings aren’t enforced.

You can't use `getQueryLocator` with any query that contains an [aggregate function](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-agg-fns.html).

Each executed `getQueryLocator` method counts against the governor limit of 10,000 total records retrieved and the total number of SOQL queries issued.

For more information, see [Understanding Apex Managed Sharing](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-bulk-sharing.html), and [IdeaStandardSetController Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/ideastandardsetcontroller/apex-pages-ideastandardsetcontroller.md#ideastandardsetcontroller-class).

### getQueryLocator(query, accessLevel)

Creates a QueryLocator object used in batch Apex or Visualforce.

#### Signature

`public static Database.QueryLocator getQueryLocator(String query, System.AccessLevel accessLevel)`



#### Parameters

-   **_query_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.QueryLocator](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/querylocator/apex-methods-system-database-batch.md#querylocator-class)

#### Usage

The access level is evaluated only when the `QueryLocator` is created. A `QueryLocator` can be long lived, such as when used in a batch. We don’t reevaluate the object and field-level security with each iteration of the `QueryLocator`. As a result, if you specify user mode, and then change the security settings after the `QueryLocator` is created, the new settings aren’t enforced.

You can't use `getQueryLocator` with any query that contains an [aggregate function](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-agg-fns.html).

Each executed `getQueryLocator` method counts against the governor limit of 10,000 total records retrieved and the total number of SOQL queries issued.

For more information, see [Understanding Apex Managed Sharing](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-bulk-sharing.html), and [StandardSetController Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/standardsetcontroller/apex-pages-standardsetcontroller.md#standardsetcontroller-class).

### `getQueryLocatorWithBinds(query, bindMap, accessLevel)`

Creates a QueryLocator object used in batch Apex or Visualforce. Bind variables in the query are resolved from the _bindMap_ Map parameter directly with the key, rather than from Apex code variables.

#### Signature

`public static Database.QueryLocator getQueryLocatorWithBinds(String query, Map<String, Object> bindMap, System.AccessLevel accessLevel)`



#### Parameters

- _query_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

      SOQL query that includes Apex bind variables preceded by a colon. All bind variables must have a key in the _bindMap_ Map.

- _bindMap_

    - : Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class), Object>

      A map that contains keys for each bind variable specified in the SOQL _queryString_ and its value. The keys can’t be null or duplicates, and the values can’t be null or empty strings.

- _accessLevel_

    - : Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

      The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced.

#### Return Value

Type: [Database.QueryLocator](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/querylocator/apex-methods-system-database-batch.md#querylocator-class)

#### Usage

The access level is evaluated only when the `QueryLocator` is created. A `QueryLocator` can be long lived, such as when used in a batch. We don’t reevaluate the object and field-level security with each iteration of the `QueryLocator`. As a result, if you specify user mode, and then change the security settings after the `QueryLocator` is created, the new settings aren’t enforced.

You can't use `getQueryLocatorWithBinds` with any query that contains an [aggregate function](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-agg-fns.html).

Each executed `getQueryLocatorWithBinds` method counts against the governor limit for the total number of records retrieved by Database.getQueryLocator(10,000) and the total number of SOQL queries issued. See [Per Transaction Apex Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce-apex-reference-guide.meta/salesforce-apex-reference-guide/resource_apex_limits_section.htm).

For more information, see [Understanding Apex Managed Sharing](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-bulk-sharing.html), and [StandardSetController Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/standardsetcontroller/apex-pages-standardsetcontroller.md#standardsetcontroller-class).

#### Example

In this example, the SOQL query uses a bind variable for an Account name. Its value (`Acme Corporation`) is passed in using the _acctBinds_ Map.


```apex
public with sharing class TestBatch implements Database.Batchable<sObject>{

   private Map<String, Object> acctBinds = new Map<String, Object>{'acctName' => 'Acme Corporation'};
   
   private String query = 'Select Id From Account where name = :acctName';

   public Database.QueryLocator start(Database.BatchableContext BC){
      return Database.getQueryLocatorWithBinds(query, acctBinds, AccessLevel.USER_MODE);
   }

   public void execute(Database.BatchableContext BC, List<sObject> scope){
   }

   public void finish(Database.BatchableContext BC){
   }
}
```

### getUpdated(sobjectType, startDate, endDate)

Returns the list of individual records that have been updated for an sObject type within the specified start and end dates and times.

#### Signature

`public static Database.GetUpdatedResult getUpdated(String sobjectType, Datetime startDate, Datetime endDate)`



#### Parameters

-   **_sobjectType_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The _sObjectType_ argument is the sObject type name for which to get the updated records, such as account or merchandise__c.

-   **_startDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

    The _startDate_ argument is the start date and time of the updated records time window.

-   **_endDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

    The _endDate_ argument is the end date and time of the updated records time window.


#### Return Value

Type: [Database.GetUpdatedResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/getupdatedresult/apex-class-database-getupdatedresult.md#getupdatedresult-class)

#### Usage

The date range for the returned results is no more than 30 days previous to the day the call is executed.

#### Example


```apex
Database.GetUpdatedResult r =
 Database.getUpdated(
  'Merchandise__c',
  Datetime.now().addHours(-1),
  Datetime.now());
```

### insert(recordToInsert, allOrNone)

Adds an sObject, such as an individual account or contact, to your organization's data.

#### Signature

`public static Database.SaveResult insert(sObject recordToInsert, Boolean allOrNone)`







#### Parameters

-   **_recordToInsert_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

#### Usage

`insert` is analogous to the INSERT statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `insert` method counts against the governor limit for DML statements.

### insert(recordsToInsert, allOrNone)

Adds one or more sObjects, such as individual accounts or contacts, to your organization’s data.

#### Signature

`public static Database.SaveResult[] insert(sObject[] recordsToInsert, Boolean allOrNone)`







#### Parameters

-   **_recordsToInsert_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) []

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)[]

#### Usage

`insert` is analogous to the INSERT statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `insert` method counts against the governor limit for DML statements.

#### Example

Example:

The following example inserts two accounts:


```apex
Account a = new Account(name = 'Acme1');
Database.SaveResult[] lsr = Database.insert(
    new Account[]{a, new Account(Name = 'Acme2')},
    false);

```

### insert(recordToInsert, dmlOptions)

Adds an sObject, such as an individual account or contact, to your organization's data.

#### Signature

`public static Database.SaveResult insert(sObject recordToInsert, Database.DMLOptions dmlOptions)`



#### Parameters

-   **_recordToInsert_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

#### Usage

`insert` is analogous to the INSERT statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `insert` method counts against the governor limit for DML statements.

### insert(recordsToInsert, dmlOptions)

Adds one or more sObjects, such as individual accounts or contacts, to your organization's data.

#### Signature

`public static Database.SaveResult insert(sObject[] recordsToInsert, Database.DMLOptions dmlOptions)`



#### Parameters

-   **_recordsToInsert_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)[]

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)[]

#### Usage

`insert` is analogous to the INSERT statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `insert` method counts against the governor limit for DML statements.

### `insert(recordToInsert, allOrNone, accessLevel)`

Adds an sObject, such as an individual account or contact, to your organization's data.

#### Signature

`public static Database.SaveResult insert(SObject recordToInsert, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordToInsert_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

`insert` is analogous to the INSERT statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `insert` method counts against the governor limit for DML statements.

### `insert(recordsToInsert, allOrNone, accessLevel)`

Adds one or more sObjects, such as individual accounts or contacts, to your organization’s data.

#### Signature

`public static List<Database.SaveResult> insert(List<SObject> recordsToInsert, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordsToInsert_**:

    Type: List\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

`insert` is analogous to the INSERT statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `insert` method counts against the governor limit for DML statements.

### `insert(recordToInsert, dmlOptions, accessLevel)`

Adds an sObject, such as an individual account or contact, to your organization's data.

#### Signature

`public static Database.SaveResult insert(SObject recordToInsert, Database.DMLOptions dmlOptions, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordToInsert_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

#### Usage

`insert` is analogous to the INSERT statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `insert` method counts against the governor limit for DML statements.

### `insert(recordsToInsert, dmlOptions, accessLevel)`

Adds one or more sObjects, such as individual accounts or contacts, to your organization's data.

#### Signature

`public static List<Database.SaveResult> insert(List<SObject> recordsToInsert, Database.DMLOptions dmlOptions, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordsToInsert_**:

    Type: List\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

#### Usage

`insert` is analogous to the INSERT statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `insert` method counts against the governor limit for DML statements.

### insertAsync(sobjects, callback)

Initiates requests to add external object data to the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources. Allows referencing a callback class whose `processSave` method is called for each record after the remote operations are completed.

#### Signature

`public static List<Database.SaveResult> insertAsync(List<SObject> sobjects, DataSource.AsyncSaveCallback callback)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to insert.

-   **_callback_**:

    Type: [DataSource.AsyncSaveCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md#asyncsavecallback-class)

    The callback object that contains the state in the originating context and an action (the `processSave` method) that executes after the insert operation is completed. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncSaveCallback`.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the insert operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

#### Usage

`Database.insertAsync()` methods can’t be executed in the context of a portal user, even when the portal user is a community member. To add external object records via Apex, use `Database.insertImmediate()` methods.

### insertAsync(sobject, callback)

Initiates a request to add external object data to the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processSave` method is called after the remote operation is completed.

#### Signature

`public static Database.SaveResult insertAsync(SObject sobject, DataSource.AsyncSaveCallback callback)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) The external object record to insert.

-   **_callback_**:

    Type: [DataSource.AsyncSaveCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md#asyncsavecallback-class)

    The callback object that contains the state in the originating context and an action (the `processSave` method) that executes after the insert operation is completed. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncSaveCallback`.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation. The result corresponds to the record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

#### Usage

`Database.insertAsync()` methods can’t be executed in the context of a portal user, even when the portal user is a community member. To add external object records via Apex, use `Database.insertImmediate()` methods.

### insertAsync(sobjects)

Initiates requests to add external object data to the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

#### Signature

`public static List<Database.SaveResult> insertAsync(List<SObject> sobjects)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to insert.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the insert operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

#### Usage

`Database.insertAsync()` methods can’t be executed in the context of a portal user, even when the portal user is a community member. To add external object records via Apex, use `Database.insertImmediate()` methods.

### insertAsync(sobject)

Initiates a request to add external object data to the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

#### Signature

`public static Database.SaveResult insertAsync(SObject sobject)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The external object record to insert.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation. The result corresponds to the record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

#### Usage

`Database.insertAsync()` methods can’t be executed in the context of a portal user, even when the portal user is a community member. To add external object records via Apex, use `Database.insertImmediate()` methods.

### insertAsync(sobjects, callback, accessLevel)

Initiates requests to add external object data to the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources. Allows referencing a callback class whose `processSave` method is called for each record after the remote operations are completed.

#### Signature>

`public static List<Database.SaveResult> insertAsync(List<SObject> sobjects, DataSource.AsyncSaveCallback callback, System.AccessLevel accessLevel)`



#### Parameters>

-   **_sobjects_**: Type: List\<SObject\> List of external object records to insert.
-   **_callback_**: Type: [DataSource.AsyncSaveCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md#asyncsavecallback-class) The callback object that contains the state in the originating context and an action (the `processSave` method) that executes after the insert operation is completed. The execution is in system mode regardless of the `accessLevel` parameter. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncSaveCallback`.
-   **_accessLevel_**: Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class) (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.

#### Return Value>

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the insert operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

#### Usage>

`Database.insertAsync()` methods can’t be executed in the context of a portal user, even when the portal user is a community member. To add external object records via Apex, use `Database.insertImmediate()` methods.

### insertAsync(sobject, callback, accessLevel)

Initiates a request to add external object data to the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processSave` method is called after the remote operation is completed.

#### Signature

`public static Database.SaveResult insertAsync(SObject sobject, DataSource.AsyncSaveCallback callback, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) The external object record to insert.

-   **_callback_**:

    Type: [DataSource.AsyncSaveCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md#asyncsavecallback-class)

    The callback object that contains the state in the originating context and an action (the `processSave` method) that executes after the insert operation is completed. The execution is in system mode regardless of the `accessLevel` parameter. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncSaveCallback`.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation. The result corresponds to the record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

#### Usage

`Database.insertAsync()` methods can’t be executed in the context of a portal user, even when the portal user is a community member. To add external object records via Apex, use `Database.insertImmediate()` methods.

### insertAsync(sobjects, accessLevel)

Initiates requests to add external object data to the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

#### Signature

`public static List<Database.SaveResult> insertAsync(List<SObject> sobjects, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to insert.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the insert operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

#### Usage

`Database.insertAsync()` methods can’t be executed in the context of a portal user, even when the portal user is a community member. To add external object records via Apex, use `Database.insertImmediate()` methods.

### insertAsync(sobject, accessLevel)

Initiates a request to add external object data to the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

#### Signature

`public static Database.SaveResult insertAsync(SObject sobject, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The external object record to insert.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation. The result corresponds to the record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

#### Usage

`Database.insertAsync()` methods can’t be executed in the context of a portal user, even when the portal user is a community member. To add external object records via Apex, use `Database.insertImmediate()` methods.

### insertImmediate(sobjects)

Initiates requests to add external object data to the relevant external systems. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

#### Signature

`public static List<Database.SaveResult> insertImmediate(List<SObject> sobjects)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to insert.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the insert operation.

#### Usage

The operation allows partial success. If one or more record inserts fail, the method doesn’t throw an exception and the remainder of the DML operation can still succeed. The returned `SaveResult` objects indicate whether the operation was successful. If it wasn’t successful, the objects also return the error code and description.

### insertImmediate(sobject)

Initiates a request to add external object data to the relevant external system. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

#### Signature

`public static Database.SaveResult insertImmediate(SObject sobject)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The external object record to insert.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation.

#### Usage

If a record insert fails, the method doesn’t throw an exception. The returned `SaveResult` object indicates whether the operation was successful. If it wasn’t successful, the object returns the error code and description.

### `insertImmediate(sobjects, accessLevel)`

Initiates requests to add external object data to the relevant external systems. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

#### Signature

`public static List<Database.SaveResult> insertImmediate(List<SObject> sobjects, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to insert.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the insert operation.

#### Usage

The operation allows partial success. If one or more record inserts fail, the method doesn’t throw an exception and the remainder of the DML operation can still succeed. The returned `SaveResult` objects indicate whether the operation was successful. If it wasn’t successful, the objects also return the error code and description.

### `insertImmediate(sobject, accessLevel)`

Initiates a request to add external object data to the relevant external system. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

#### Signature

`public static Database.SaveResult insertImmediate(SObject sobject, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The external object record to insert.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation.

#### Usage

If a record update fails, the method doesn’t throw an exception. The returned `SaveResult` object indicates whether the operation was successful. If it failed, the object returns the error code and description.

### merge(mergeToRecord, duplicateId)

Merges the duplicate record into the `mergeToRecord` sObject record of the same type, deleting the duplicate, and reparenting any related records. Merges only accounts, contacts, or leads.

#### Signature

`public static Database.MergeResult merge(sObject mergeToRecord, Id duplicateId)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the duplicate record is merged into.

-   **_duplicateId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

    The ID of the record to merge with the mergeToRecord. This record must be of the same sObject type as the mergeToRecord.


#### Return Value

Type: [Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### merge(mergeToRecord, duplicateRecord)

Merges the duplicate sObject record into the `mergeToRecord` sObject record of the same type, deleting the duplicate, and reparenting any related records.

#### Signature

`public static Database.MergeResult merge(sObject mergeToRecord, sObject duplicateRecord)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the duplicate record is merged into.

-   **_duplicateRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record to merge with the mergeToRecord. This sObject must be of the same type as the mergeToRecord.


#### Return Value

Type: [Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### merge(mergeToRecord, duplicateIds)

Merges up to two records of the same sObject type into the `mergeToRecord` sObject record, deleting the others, and reparenting any related records.

#### Signature

`public static List<Database.MergeResult> merge(sObject mergeToRecord, List<Id> duplicateIds)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the other records are merged into.

-   **_duplicateIds_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\>

    A list of IDs of up to two records to merge with the mergeToRecord. These records must be of the same sObject type as the mergeToRecord.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)>

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### merge(mergeToRecord, duplicateRecords)

Merges up to two records of the same object type into the `mergeToRecord` sObject record, deleting the others, and reparenting any related records.

#### Signature

`public static List<Database.MergeResult> merge(sObject mergeToRecord, List<SObject> duplicateRecords)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the other sObjects are merged into.

-   **_duplicateRecords_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

    A list of up to two sObject records to merge with the mergeToRecord. These sObjects must be of the same type as the mergeToRecord.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)>

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### merge(mergeToRecord, duplicateId, allOrNone)

Merges the duplicate record into the `mergeToRecord` sObject record of the same type, optionally returning any errors, deleting the duplicate, and reparenting any related records. Merges only accounts, contacts, or leads.

#### Signature

`public static Database.MergeResult merge(sObject mergeToRecord, Id duplicateId, Boolean allOrNone)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the duplicate record is merged into.

-   **_duplicate_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

    The ID of the record to merge with the mergeToRecord. This record must be of the same sObject type as the mergeToRecord.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### merge(mergeToRecord, duplicateRecord, allOrNone)

Merges the duplicate sObject record into the `mergeToRecord` sObject of the same type, optionally returning any errors, deleting the duplicate, and reparenting any related records.

#### Signature

`public static Database.MergeResult merge(sObject mergeToRecord, sObject duplicateRecord, Boolean allOrNone)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the duplicate record is merged into.

-   **_duplicateRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record to merge with the mergeToRecord. This sObject must be of the same type as the mergeToRecord.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### merge(mergeToRecord, duplicateIds, allOrNone)

Merges up to two records of the same sObject type into the `mergeToRecord` sObject record, optionally returning any errors, deleting the duplicates, and reparenting any related records.

#### Signature

`public static List<Database.MergeResult> merge(sObject mergeToRecord, List<Id> duplicateIds, Boolean allOrNone)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the other records are merged into.

-   **_duplicateIds_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\>

    A list of IDs of up to two records to merge with the mergeToRecord. These records must be of the same sObject type as the mergeToRecord.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)>

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### merge(mergeToRecord, duplicateRecords, allOrNone)

Merges up to two records of the same object type into the `mergeToRecord` sObject record, optionally returning any errors, deleting the duplicates, and reparenting any related records.

#### Signature

`public static List<Database.MergeResult> merge(sObject mergeToRecord, List<SObject> duplicateRecords, Boolean allOrNone)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the other sObjects are merged into.

-   **_duplicateRecords_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

    A list of up to two sObject records to merge with the mergeToRecord. These sObjects must be of the same type as the mergeToRecord.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)>

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### `merge(mergeToRecord, duplicateId, accessLevel)`

Merges the duplicate record into the `mergeToRecord` sObject record of the same type, deleting the duplicate, and reparenting any related records. Merges only accounts, contacts, or leads.

#### Signature

`public static Database.MergeResult merge(SObject mergeToRecord, Id duplicateId, System.AccessLevel accessLevel)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the duplicate record is merged into.

-   **_duplicateId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

    The ID of the record to merge with the mergeToRecord. This record must be of the same sObject type as the mergeToRecord.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### `merge(mergeToRecord, duplicateRecord, accessLevel)`

Merges the specified duplicate sObject record into the `mergeToRecord` sObject of the same type, deleting the duplicate, and reparenting any related records.

#### Signature

`public static Database.MergeResult merge(SObject mergeToRecord, SObject duplicateRecord, System.AccessLevel accessLevel)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the duplicate record is merged into.

-   **_duplicateRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record to merge with the mergeToRecord. This sObject must be of the same type as the mergeToRecord.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### `merge(mergeToRecord, duplicateIds, accessLevel)`

Merges up to two records of the same sObject type into the `mergeToRecord` sObject record, deleting the others, and reparenting any related records.

#### Signature

`public static List<Database.MergeResult> merge(SObject mergeToRecord, List<Id> duplicateIds, System.AccessLevel accessLevel)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the other records are merged into.

-   **_duplicateIds_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\> A list of IDs of up to two records to merge with the mergeToRecord. These records must be of the same sObject type as the mergeToRecord.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)>

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### `merge(mergeToRecord, duplicateRecords, accessLevel)`

Merges up to two records of the same object type into the `mergeToRecord` sObject record, deleting the others, and reparenting any related records.

#### Signature

`public static List<Database.MergeResult> merge(SObject mergeToRecord, List<SObject> duplicateRecords, System.AccessLevel accessLevel)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject that the other sObject records are merged into.

-   **_duplicateRecords_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\> A list of up to two sObject records to merge with the mergeToRecord. These sObjects must be of the same type as the mergeToRecord.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)>

#### Usage

Each executed `merge` method counts against the governor limit for DML statements.

### `merge(mergeToRecord, duplicateId, allOrNone, accessLevel)`

Merges the duplicate record into the `mergeToRecord` sObject record of the same type, optionally returning any errors, deleting the duplicate, and reparenting any related records. Merges only accounts, contacts, or leads.

#### Signature

`public static Database.MergeResult merge(SObject mergeToRecord, Id duplicateId, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the duplicate record is merged into.

-   **_duplicateId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

    The ID of the record to merge with the mergeToRecord. This record must be of the same sObject type as the mergeToRecord.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

Each executed `merge` method counts against the governor limit for DML statements.

### `merge(mergeToRecord, duplicateRecord, allOrNone, accessLevel)`

Merges the duplicate sObject record into the `mergeToRecord` sObject record of the same type, optionally returning any errors, deleting the duplicate, and reparenting any related records.

#### Signature

`public static Database.MergeResult merge(SObject mergeToRecord, SObject duplicateRecord, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the duplicate record is merged into.

-   **_duplicateRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record to merge with the mergeToRecord. This sObject must be of the same type as the mergeToRecord.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

Each executed `merge` method counts against the governor limit for DML statements.

### `merge(mergeToRecord, duplicateIds, allOrNone, accessLevel)`

Merges up to two records of the same sObject type into the `mergeToRecord` sObject record, optionally returning any errors, deleting the duplicates, and reparenting any related records.

#### Signature

`public static List<Database.MergeResult> merge(SObject mergeToRecord, List<Id> duplicateIds, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the other records are merged into.

-   **_duplicateIds_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\> A list of IDs of up to two records to merge with the mergeToRecord. These records must be of the same sObject type as the mergeToRecord.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)>

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

Each executed `merge` method counts against the governor limit for DML statements.

### `merge(mergeToRecord, duplicateRecords, allOrNone, accessLevel)`

Merges up to two records of the same object type into the `mergeToRecord` sObject record, optionally returning any errors, deleting the duplicates, and reparenting any related records.

#### Signature

`public static List<Database.MergeResult> merge(SObject mergeToRecord, List<SObject> duplicateRecords, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_mergeToRecord_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    The sObject record that the other sObjects are merged into.

-   **_duplicateRecords_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\> A list of up to two sObject records to merge with the mergeToRecord. These sObjects must be of the same type as the mergeToRecord.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Database.MergeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/mergeresult/apex-class-database-mergeresult.md#mergeresult-class)>

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

Each executed `merge` method counts against the governor limit for DML statements.

### query(queryString)

Creates a dynamic SOQL query at runtime.

#### Signature

`public static List<SObject> query(String queryString)`



#### Parameters

-   **_queryString_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)>

#### Usage

This method can be used wherever a static SOQL query can be used, such as in regular assignment statements and `for` loops. Unlike inline SOQL, fields in bind variables aren’t supported. For more information, see [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.html).

`Database.query()` calls containing an inner query for a related child object may not return the entire result set based on the size and complexity of the records requested. Instead, use `Database.getQueryLocator()` in conjunction with Apex Batch. Alternatively, you can use the same SOQL query with SOAP API to be able to access all the resulting records. 

Each executed `query` method counts against the governor limit for SOQL queries.

### `query(queryString, accessLevel)`

Creates a dynamic SOQL query at runtime.

#### Signature

`public static List<SObject> query(String queryString, System.AccessLevel accessLevel)`



#### Parameters

-   **_queryString_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)>

#### Usage

This method can be used wherever a static SOQL query can be used, such as in regular assignment statements and `for` loops. Unlike inline SOQL, fields in bind variables aren’t supported. For more information, see [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.html).

`Database.query()` calls containing an inner query for a related child object may not return the entire result set based on the size and complexity of the records requested. Instead, use `Database.getQueryLocator()` in conjunction with Apex Batch. Alternatively, you can use the same SOQL query with SOAP API to be able to access all the resulting records. 

Each executed `query` method counts against the governor limit for SOQL queries.

### `queryWithBinds(queryString, bindMap, accessLevel)`

Creates a dynamic SOQL query at runtime. Bind variables in the query are resolved from the _bindMap_ Map parameter directly with the key, rather than from Apex code variables.

#### Signature

`public static List<SObject> queryWithBinds(String queryString, Map<String, Object> bindMap, System.AccessLevel accessLevel)`



#### Parameters

-   **_queryString_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    SOQL query that includes Apex bind variables or expressions preceded by a colon. All bind variables must have a key in the _bindMap_ Map.

-   **_bindMap_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class), Object\> A map that contains keys for each bind variable specified in the SOQL _queryString_ and its value. The keys can’t be null or duplicates, and the values can’t be null or empty strings.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)>

#### Usage

This method can be used wherever a static SOQL query can be used, such as in regular assignment statements and `for` loops.

For more information, see [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.html).

Each executed `queryWithBinds` method counts against the governor limit for SOQL queries.

#### Example

In this example, the SOQL query uses a bind variable for an Account name. Its value (`Acme Inc.`) is passed in to the method using the _nameBind_ Map. The `accountName` variable isn't (and doesn’t have to be) in scope when the query is executed within the method.


```apex
public static List<Account> simpleBindingSoqlQuery(Map<String, Object> bindParams) {
    String queryString =
        'SELECT Id, Name ' +
        'FROM Account ' +
        'WHERE name = :name';
    return Database.queryWithBinds(
        queryString,
        bindParams,
        AccessLevel.USER_MODE
    );
}

String accountName = 'Acme Inc.';
Map<String, Object> nameBind = new Map<String, Object>{'name' => accountName};
List<Account> accounts = simpleBindingSoqlQuery(nameBind);
System.debug(accounts);
```

### `releaseSavepoint(databaseSavepoint)`

Releases a given savepoint. All savepoints that are subsequent to the given one are also released.

#### Signature

`public static void releaseSavepoint(System.Savepoint databaseSavepoint)`



#### Parameters

-   **_databaseSavepoint_**:

    Type: System.Savepoint


#### Return Value

Type: void

#### Versioned Behavior Changes

For Apex tests with API version 60.0 or later, all savepoints are released when `Test.startTest()` and `Test.stopTest()` are called. If any savepoints are reset, a `SAVEPOINT_RESET` event is logged.

Before API version 60.0, making a callout after creating savepoints throws a `CalloutException` regardless of whether there was uncommitted DML or the changes were rolled back to a savepoint. Also, before API version 60.0, both `Database.rollback(databaseSavepoint)` and `Database.setSavepoint()` calls incremented the DML row usage limit.

### rollback(databaseSavepoint)

Restores the database to the state specified by the savepoint variable. Any emails submitted since the last savepoint are also rolled back and not sent.

#### Signature

`public static Void rollback(System.Savepoint databaseSavepoint)`



#### Parameters

-   **_databaseSavepoint_**:

    Type: System.Savepoint


#### Return Value

Type: Void

#### Usage

Note the following:

-   Static variables aren’t reverted during a rollback. If you try to run the trigger again, the static variables retain the values from the first run.

-   Each rollback counts against the governor limit for DML statements. You receive a runtime error if you try to roll back the database additional times.
-   The ID on an sObject inserted after setting a savepoint isn’t cleared after a rollback. Create an sObject to insert after a rollback. Attempting to insert the sObject using the variable created before the rollback fails because the sObject variable has an ID. Updating or upserting the sObject using the same variable also fails because the sObject isn’t in the database and, thus, can’t be updated.

For an example, see [Transaction Control](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-transaction-control.html).

#### Versioned Behavior Changes

For Apex tests with API version 60.0 or later, all savepoints are released when `Test.startTest()` and `Test.stopTest()` are called. If any savepoints are reset, a `SAVEPOINT_RESET` event is logged.

Before API version 60.0, making a callout after creating savepoints throws a `CalloutException` regardless of whether there was uncommitted DML or the changes were rolled back to a savepoint. Also, before API version 60.0, both `Database.rollback(Savepoint)` and `Database.setSavepoint()` calls incremented the DML row usage limit.

### setSavepoint()

Returns a savepoint variable that can be stored as a local variable, then used with the `rollback` method to restore the database to that point.

#### Signature

`public static System.Savepoint setSavepoint()`



#### Return Value

Type: System.Savepoint

#### Usage

Note the following:

-   If you set more than one savepoint, then roll back to a savepoint that isn’t the last savepoint you generated, the later savepoint variables become invalid. For example, if you generated savepoint `SP1` first, savepoint `SP2` after that, and then you rolled back to `SP1`, the variable `SP2` would no longer be valid. You receive a runtime error if you try to use it.
-   References to savepoints can’t cross trigger invocations because each trigger invocation is a new trigger context. If you declare a savepoint as a static variable then try to use it across trigger contexts, you receive a run-time error.
-   Each savepoint you set counts against the governor limit for DML statements.
-   When you call `IntegrationTest.commitTestOnly()`, active savepoints created with `Database.setSavepoint()` are committed and released. See [Apex Integration Tests (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-integration-testing.html).

For an example, see [Transaction Control](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-transaction-control.html).

#### Versioned Behavior Changes

For Apex tests with API version 60.0 or later, all savepoints are released when `Test.startTest()` and `Test.stopTest()` are called. If any savepoints are reset, a `SAVEPOINT_RESET` event is logged.

Before API version 60.0, making a callout after creating savepoints throws a `CalloutException` regardless of whether there was uncommitted DML or the changes were rolled back to a savepoint. Also, before API version 60.0, both `Database.rollback(Savepoint)` and `Database.setSavepoint()` calls incremented the DML row usage limit.

### undelete(recordToUndelete, allOrNone)

Restores an existing sObject record, such as an individual account or contact, from your organization's Recycle Bin.

#### Signature

`public static Database.UndeleteResult undelete(sObject recordToUndelete, Boolean allOrNone)`





#### Parameters

-   **_recordToUndelete_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.UndeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md#undeleteresult-class)

#### Usage

`undelete` is analogous to the UNDELETE statement in SQL.

Each executed `undelete` method counts against the governor limit for DML statements.

### undelete(recordsToUndelete, allOrNone)

Restores one or more existing sObject records, such as individual accounts or contacts, from your organization’s Recycle Bin.

#### Signature

`public static Database.UndeleteResult[] undelete(sObject[] recordsToUndelete, Boolean allOrNone)`





#### Parameters

-   **_recordsToUndelete_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) []

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.UndeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md#undeleteresult-class)[]

#### Usage

`undelete` is analogous to the UNDELETE statement in SQL.

Each executed `undelete` method counts against the governor limit for DML statements.

#### Example

The following example restores all accounts named 'Universal Containers'. The `ALL ROWS` keyword queries all rows for both top-level and aggregate relationships, including deleted records and archived activities.


```apex
Account[] savedAccts = [SELECT Id, Name FROM Account 
                                                           WHERE Name = 'Universal Containers' 
                                                           WITH USER_MODE ALL ROWS];
Database.UndeleteResult[] UDR_Dels = Database.undelete(savedAccts, AccessLevel.USER_MODE);

```

### undelete(recordID, allOrNone)

Restores an existing sObject record, such as an individual account or contact, from your organization's Recycle Bin.

#### Signature

`public static Database.UndeleteResult undelete(ID recordID, Boolean allOrNone)`





#### Parameters

-   **_recordID_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.UndeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md#undeleteresult-class)

#### Usage

`undelete` is analogous to the UNDELETE statement in SQL.

Each executed `undelete` method counts against the governor limit for DML statements.

### undelete(recordIDs, allOrNone)

Restores one or more existing sObject records, such as individual accounts or contacts, from your organization’s Recycle Bin.

#### Signature

`public static Database.UndeleteResult[] undelete(ID[] recordIDs, Boolean allOrNone)`





#### Parameters

-   **_RecordIDs_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)[]

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.UndeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md#undeleteresult-class)[]

#### Usage

`undelete` is analogous to the UNDELETE statement in SQL.

Each executed `undelete` method counts against the governor limit for DML statements.

### `undelete(recordToUndelete, allOrNone, accessLevel)`

Restores an existing sObject record, such as an individual account or contact, from your organization's Recycle Bin.

#### Signature

`public static Database.UndeleteResult undelete(SObject recordToUndelete, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordToUndelete_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.UndeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md#undeleteresult-class)

#### Usage

`undelete` is analogous to the UNDELETE statement in SQL.

Each executed `undelete` method counts against the governor limit for DML statements.

### `undelete(recordsToUndelete, allOrNone, accessLevel)`

Restores one or more existing sObject records, such as individual accounts or contacts, from your organization’s Recycle Bin.

#### Signature

`public static List<Database.UndeleteResult> undelete(List<SObject> recordsToUndelete, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordsToUndelete_**:

    Type: List\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.UndeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md#undeleteresult-class)>

#### Usage

`undelete` is analogous to the UNDELETE statement in SQL.

Each executed `undelete` method counts against the governor limit for DML statements.

### `undelete(recordID, allOrNone, accessLevel)`

Restores an existing sObject record, such as an individual account or contact, from your organization's Recycle Bin.

#### Signature

`public static Database.UndeleteResult undelete(Id recordID, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordID_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.UndeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md#undeleteresult-class)

#### Usage

`undelete` is analogous to the UNDELETE statement in SQL.

Each executed `undelete` method counts against the governor limit for DML statements.

### `undelete(recordIDs, allOrNone, accessLevel)`

Restores one or more existing sObject records, such as individual accounts or contacts, from your organization’s Recycle Bin.

#### Signature

`public static List<Database.UndeleteResult> undelete(List<Id> recordIDs, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordIDs_**:

    Type: List\<[ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\>

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.UndeleteResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md#undeleteresult-class)>

#### Usage

`undelete` is analogous to the UNDELETE statement in SQL.

Each executed `undelete` method counts against the governor limit for DML statements.

### update(recordToUpdate, allOrNone)

Modifies an existing sObject record, such as an individual account or contact, in your organization's data.

#### Signature

`public static Database.SaveResult update(sObject recordToUpdate, Boolean allOrNone)`





#### Parameters

-   **_recordToUpdate_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

#### Usage

`update` is analogous to the UPDATE statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `update` method counts against the governor limit for DML statements.

#### Example

The following example updates the `BillingCity` field on a single account.


```apex
Account a = new Account(Name='SFDC');
insert as user a;

Account myAcct =
  [SELECT Id, Name, BillingCity
   FROM Account WHERE Id = :a.Id WITH USER_MODE];
myAcct.BillingCity = 'San Francisco';

Database.SaveResult SR =
  Database.update(myAcct, AccessLevel.USER_MODE);

```

### update(recordsToUpdate, allOrNone)

Modifies one or more existing sObject records, such as individual accounts or contacts, in your organization’s data.

#### Signature

`public static Database.SaveResult[] update(sObject[] recordsToUpdate, Boolean allOrNone)`



#### Parameters

-   **_recordsToUpdate_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) []

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)[]

#### Usage

`update` is analogous to the UPDATE statement in SQL.

Each executed `update` method counts against the governor limit for DML statements.

### update(recordToUpdate, dmlOptions)

Modifies an existing sObject record, such as an individual account or contact, in your organization's data.

#### Signature

`public static Database.SaveResult update(sObject recordToUpdate, Database.DmlOptions dmlOptions)`





#### Parameters

-   **_recordToUpdate_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

#### Usage

`update` is analogous to the UPDATE statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `update` method counts against the governor limit for DML statements.

### update(recordsToUpdate, dmlOptions)

Modifies one or more existing sObject records, such as individual accounts or contacts, in your organization’s data.

#### Signature

`public static Database.SaveResult[] update(sObject[] recordsToUpdate, Database.DMLOptions dmlOptions)`



#### Parameters

-   **_recordsToUpdate_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) []

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)[]

#### Usage

`update` is analogous to the UPDATE statement in SQL.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `update` method counts against the governor limit for DML statements.

### `update(recordToUpdate, allOrNone, accessLevel)`

Modifies an existing sObject record, such as an individual account or contact, in your organization's data.

#### Signature

`public static Database.SaveResult update(SObject recordToUpdate, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordToUpdate_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

### `update(recordsToUpdate, allOrNone, accessLevel)`

Modifies one or more existing sObject records, such as individual accounts or contacts, in your organization’s data.

#### Signature

`public static List<Database.SaveResult> update(List<SObject> recordsToUpdate, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordsToUpdate_**:

    Type: List\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

### `update(recordToUpdate, dmlOptions, accessLevel)`

Modifies an existing sObject record, such as an individual account or contact, in your organization's data.

#### Signature

`public static Database.SaveResult update(SObject recordToUpdate, Database.DMLOptions dmlOptions, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordToUpdate_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

### `update(recordsToUpdate, dmlOptions, accessLevel)`

Modifies one or more existing sObject records, such as individual accounts or contacts, in your organization’s data.

#### Signature

`public static List<Database.SaveResult> update(List<SObject> recordsToUpdate, Database.DMLOptions dmlOptions, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordsToUpdate_**:

    Type: List\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

-   **_dmlOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

    The optional _dmlOptions_ parameter specifies additional data for the transaction, such as assignment rule information or rollback behavior when errors occur during record insertions.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

### upsert(recordToUpsert, externalIdField, allOrNone)

Creates a new sObject record or updates an existing sObject record within a single statement, using a specified field to determine the presence of existing objects, or the ID field if no field is specified.

#### Signature

`public static Database.UpsertResult upsert(sObject recordToUpsert, Schema.SObjectField externalIDField, Boolean allOrNone)`









#### Parameters

-   **_recordToUpsert_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_externalIdField_**:

    Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)

    (Optional) The _externalIdField_ is of type `Schema.SObjectField`, that is, a field token. Find the token for the field by using the `fields` special method. For example, `Schema.SObjectField f = Account.Fields.MyExternalId`. The _externalIdField_ parameter is the field that `upsert()` uses to match sObjects with existing records. This field can be a custom field marked as external ID, or a standard field with the `idLookup` attribute.

    **note:** If _externalIdField_ isn’t specified, then the ID field is used to determine a match with existing records.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.UpsertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/upsertresult/apex-methods-system-database-upsertresult.md#upsertresult-class)

#### Usage

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `upsert` method counts against the governor limit for DML statements.

For more information on how the upsert operation works, see the [upsert() statement](https://developer.salesforce.com/docs/platform/apex-ref/dml/apex-dml-section.md#upsert-statement).

### upsert(recordsToUpsert, externalIdField, allOrNone)

Creates new sObject records or updates existing sObject records within a single statement, using a specified field to determine the presence of existing objects, or the ID field if no field is specified.

#### Signature

`public static Database.UpsertResult[] upsert(sObject[] recordsToUpsert, Schema.SObjectField externalIdField, Boolean allOrNone)`









#### Parameters

-   **_recordsToUpsert_**:

    Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) []

-   **_externalIdField_**:

    Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)

    (Optional) The _externalIdField_ is of type `Schema.SObjectField`, that is, a field token. Find the token for the field by using the `fields` special method. For example, `Schema.SObjectField f = Account.Fields.MyExternalId`. The _externalIdField_ parameter is the field that `upsert()` uses to match sObjects with existing records. This field can be a custom field marked as external ID, or a standard field with the `idLookup` attribute.

    **note:** If _externalIdField_ isn’t specified, then the ID field is used to determine a match with existing records.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Database.UpsertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/upsertresult/apex-methods-system-database-upsertresult.md#upsertresult-class)[]

#### Usage

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `upsert` method counts against the governor limit for DML statements.

For more information on how the upsert operation works, see the [upsert() statement](https://developer.salesforce.com/docs/platform/apex-ref/dml/apex-dml-section.md#upsert-statement).

### `upsert(recordToUpsert, externalIdField, allOrNone, accessLevel)`

Creates a new sObject record or updates an existing sObject record within a single statement, using a specified field to determine the presence of existing objects, or the ID field if no field is specified.

#### Signature

`public static Database.UpsertResult upsert(SObject recordToUpsert, Schema.SObjectField externalIdField, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordToUpsert_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

-   **_externalIdField_**:

    Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)

    (Optional) The _externalIdField_ is of type `Schema.SObjectField`, that is, a field token. Find the token for the field by using the `fields` special method. For example, `Schema.SObjectField f = Account.Fields.MyExternalId`. The _externalIdField_ parameter is the field that `upsert()` uses to match sObjects with existing records. This field can be a custom field marked as external ID, or a standard field with the `idLookup` attribute.

    **note:** If _externalIdField_ isn’t specified, then the ID field is used to determine a match with existing records.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.UpsertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/upsertresult/apex-methods-system-database-upsertresult.md#upsertresult-class)

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `upsert` method counts against the governor limit for DML statements.

For more information on how the upsert operation works, see the [upsert() statement](https://developer.salesforce.com/docs/platform/apex-ref/dml/apex-dml-section.md#upsert-statement).

### `upsert(recordsToUpsert, externalIdField, allOrNone, accessLevel)`

Creates new sObject records or updates existing sObject records within a single statement, using a specified field to determine the presence of existing objects, or the ID field if no field is specified.

#### Signature

`public static List<Database.UpsertResult> upsert(List<SObject> recordsToUpsert, Schema.SObjectField externalIdField, Boolean allOrNone, System.AccessLevel accessLevel)`



#### Parameters

-   **_recordsToUpsert_**:

    Type: List\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) \>

-   **_externalIdField_**:

    Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)

    (Optional) The _externalIdField_ is of type `Schema.SObjectField`, that is, a field token. Find the token for the field by using the `fields` special method. For example, `Schema.SObjectField f = Account.Fields.MyExternalId`. The _externalIdField_ parameter is the field that `upsert()` uses to match sObjects with existing records. This field can be a custom field marked as external ID, or a standard field with the `idLookup` attribute.

    **note:** If _externalIdField_ isn’t specified, then the ID field is used to determine a match with existing records.

-   **_allOrNone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.UpsertResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/upsertresult/apex-methods-system-database-upsertresult.md#upsertresult-class)>

#### Usage

If you use the `accessLevel` parameter to specify that the method runs in user mode, we report all encountered inaccessible fields. The way to retrieve the names of these inaccessible fields depends on the value of this method's `allOrNone` parameter, or the equivalent [`DmlOptions.optAllOrNone`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_dmloptions.htm#apex_Database_DmlOptions_optAllOrNone) property. If you specify that:

-   `allOrNone=true` or `DmlOptions.optAllOrNone=true`: Catch the `DMLException` and use the `DMLException.getDMLFieldNames()` method to retrieve the list of inaccessible fields. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) for more information.
-   `allOrNone=false` or `DmlOptions.optAllOrNone=false`: For each failing record, we update the `Database.Error` object that results from the DML operation. Use the `Error.getFields()` method to retrieve the list of inaccessible fields. See the [Error Class methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_Database_Error_methods) for more information.

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

Each executed `upsert` method counts against the governor limit for DML statements.

For more information on how the upsert operation works, see the [upsert() statement](https://developer.salesforce.com/docs/platform/apex-ref/dml/apex-dml-section.md#upsert-statement).

### updateAsync(sobjects, callback)

Initiates requests to update external object data on the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources. Allows referencing a callback class whose `processSave` method is called for each record after the remote operations are completed.

#### Signature

`public static List<Database.SaveResult> updateAsync(List<SObject> sobjects, DataSource.AsyncSaveCallback callback)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\> List of external object records to modify.

-   **_callback_**:

    Type: [DataSource.AsyncSaveCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md#asyncsavecallback-class)

    The callback object that contains the state in the originating context and an action (the `processSave` method) that executes after the insert operation is completed. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncSaveCallback`.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the update operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

### updateAsync(sobject, callback)

Initiates a request to update external object data on the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processSave` method is called after the remote operation is completed.

#### Signature

`public static Database.SaveResult updateAsync(SObject sobject, DataSource.AsyncSaveCallback callback)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) External object record to modify.

-   **_callback_**:

    Type: [DataSource.AsyncSaveCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md#asyncsavecallback-class)

    The callback object that contains the state in the originating context and an action (the `processSave` method) that executes after the insert operation is completed. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncSaveCallback`.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation. The result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

### updateAsync(sobjects)

Initiates requests to update external object data on the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

#### Signature

`public static List<Database.SaveResult> updateAsync(List<SObject> sobjects)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to modify.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the update operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

### updateAsync(sobject)

Initiates a request to update external object data on the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

#### Signature

`public static Database.SaveResult updateAsync(SObject sobject)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    External object record to modify.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation. The result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

### updateAsync(sobjects, callback, accessLevel)

Initiates requests to update external object data on the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources. Allows referencing a callback class whose `processSave` method is called for each record after the remote operations are completed.

#### Signature

`public static List<Database.SaveResult> updateAsync(List<SObject> sobjects, DataSource.AsyncSaveCallback callback, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\> List of external object records to modify.

-   **_callback_**:

    Type: [DataSource.AsyncSaveCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md#asyncsavecallback-class)

    The callback object that contains the state in the originating context and an action (the `processSave` method) that executes after the insert operation is completed. The execution is in system mode regardless of the `accessLevel` parameter. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncSaveCallback`.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the update operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

### updateAsync(sobject, callback, accessLevel)

Initiates a request to update external object data on the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source. Allows referencing a callback class whose `processSave` method is called after the remote operation is completed.

#### Signature

`public static Database.SaveResult updateAsync(SObject sobject, DataSource.AsyncSaveCallback callback, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) External object record to modify.

-   **_callback_**:

    Type: [DataSource.AsyncSaveCallback](https://developer.salesforce.com/docs/platform/apex-ref/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md#asyncsavecallback-class)

    The callback object that contains the state in the originating context and an action (the `processSave` method) that executes after the insert operation is completed. The execution is in system mode regardless of the `accessLevel` parameter. Use the action callback to update org data according to the operation’s results. The callback object must extend `DataSource.AsyncSaveCallback`.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation. The result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

### updateAsync(sobjects, accessLevel)

Initiates requests to update external object data on the relevant external systems. The requests are executed asynchronously, as background operations, and are sent to the external systems that are defined by the external objects' associated external data sources.

#### Signature

`public static List<Database.SaveResult> updateAsync(List<SObject> sobjects, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to modify.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the update operation. Each result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

### updateAsync(sobject, accessLevel)

Initiates a request to update external object data on the relevant external system. The request is executed asynchronously, as a background operation, and is sent to the external system that's defined by the external object's associated external data source.

#### Signature

`public static Database.SaveResult updateAsync(SObject sobject, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    External object record to modify.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the insert operation. The result corresponds to a record processed by this asynchronous operation and is associated with a unique identifier (`asyncLocator`). The `asyncLocator` value is included in the errors array of the result. You can retrieve this identifier with `Database.getAsyncLocator()`. Retrieve the final result with `Database.getAsyncSaveResult()`.

### updateImmediate(sobjects)

Initiates requests to update external object data on the relevant external systems. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

#### Signature

`public static List<Database.SaveResult> updateImmediate(List<SObject> sobjects)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to modify.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the update operation.

#### Usage

The operation allows partial success. If one or more record updates fail, the method doesn’t throw an exception and the remainder of the DML operation can still succeed. The returned `SaveResult` objects indicate whether the operation was successful. If it wasn’t successful, the objects also return the error code and description.

### updateImmediate(sobject)

Initiates a request to update external object data on the relevant external system. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

#### Signature

`public static Database.SaveResult updateImmediate(SObject sobject)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    External object record to modify.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the update operation.

#### Usage

If a record update fails, the method doesn’t throw an exception. The returned `SaveResult` object indicates whether the operation was successful. If it wasn’t successful, the object returns the error code and description.

### `updateImmediate(sobjects, accessLevel)`

Initiates requests to update external object data on the relevant external systems. The requests are executed synchronously and are sent to the external systems that are defined by the external objects' associated external data sources. If the Apex transaction contains pending changes, the synchronous operations can't be completed and throw exceptions.

#### Signature

`public static List<Database.SaveResult> updateImmediate(List<SObject> sobjects, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobjects_**:

    Type: List\<SObject\>

    List of external object records to modify.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

Status results for the update operation.

#### Usage

The operation allows partial success. If one or more record updates fail, the method doesn’t throw an exception and the remainder of the DML operation can still succeed. The returned `SaveResult` objects indicate whether the operation was successful. If it wasn’t successful, the objects also return the error code and description.

### `updateImmediate(sobject, accessLevel)`

Initiates a request to update external object data on the relevant external system. The request is executed synchronously and is sent to the external system that's defined by the external object's associated external data source. If the Apex transaction contains pending changes, the synchronous operation can't be completed and throws an exception.

#### Signature

`public static Database.SaveResult updateImmediate(SObject sobject, System.AccessLevel accessLevel)`



#### Parameters

-   **_sobject_**:

    Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

    External object record to modify.

-   **_accessLevel_**:

    Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)

    (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.


#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

Status result for the update operation.

#### Usage

If a record update fails, the method doesn’t throw an exception. The returned `SaveResult` object indicates whether the operation was successful. If it failed, the object returns the error code and description.

