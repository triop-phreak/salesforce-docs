---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc99f102d2918f8054394a43bcfc13a54a1ec85bb9749ae7029c21390e31d1b1
title: StandardSetController Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-apexpages/standardsetcontroller/apex-pages-standardsetcontroller.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c75ff6c3fbff2b6481ba2fc127e9cda9128bb835460f197f5ca65f169468ab8
products:
  - Salesforce Platform
---

# StandardSetController Class

`StandardSetController` objects allow you to create list controllers similar to, or as extensions of, the pre-built Visualforce list controllers provided by Salesforce.

## Namespace

[ApexPages](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-apexpages.md)

## Usage

The `StandardSetController` class also contains a _prototype object_. This is a single `sObject` contained within the Visualforce StandardSetController class. If the prototype object's fields are set, those values are used during the save action, meaning that the values are applied to every record in the set controller's collection. This is useful for writing pages that perform mass updates (applying identical changes to fields within a collection of objects).

**note:** Fields that are required in other Salesforce objects will keep the same requiredness when used by the prototype object.

## Instantiation

You can instantiate a StandardSetController in either of the following ways:

-   From a list of sObjects:

    
    ```apex
    List<account> accountList = [SELECT Name FROM Account WITH USER_MODE LIMIT 20];
    ApexPages.StandardSetController ssc = new ApexPages.StandardSetController(accountList);
    ```

-   From a query locator:

    
    ```apex
    ApexPages.StandardSetController ssc = 
    new ApexPages.StandardSetController(Database.getQueryLocator([SELECT Name,CloseDate FROM Opportunity], AccessLevel.USER_MODE));
    ```


**note:** The maximum record limit for StandardSetController is 10,000 records. Instantiating StandardSetController using a query locator returning more than 10,000 records causes a LimitException to be thrown. However, instantiating StandardSetController with a list of more than 10,000 records doesn’t throw an exception, and instead truncates the records to the limit.

## Example

The following example shows how a StandardSetController object can be used in the constructor for a custom list controller:


```controller
public with sharing class opportunityList2Con {
    // ApexPages.StandardSetController must be instantiated
    // for standard list controllers
    public ApexPages.StandardSetController setCon {
        get {
            if(setCon == null) {
                setCon = new ApexPages.StandardSetController(Database.getQueryLocator(
                    [SELECT Name, CloseDate FROM Opportunity], AccessLevel.USER_MODE));
            }
            return setCon;
        }
        set;
    }

    // Initialize setCon and return a list of records
    public List<Opportunity> getOpportunities() {
        return (List<Opportunity>) setCon.getRecords();
    }
}
```

The following Visualforce markup shows how the controller above can be used in a page:


```visualforce
<apex:page controller="opportunityList2Con">
    <apex:pageBlock>
        <apex:pageBlockTable value="{!opportunities}" var="o">
            <apex:column value="{!o.Name}"/>
            <apex:column value="{!o.CloseDate}"/>
        </apex:pageBlockTable>
    </apex:pageBlock>
</apex:page>
```

-   **[StandardSetController Constructors](#standardsetcontroller-constructors)**  

-   **[StandardSetController Methods](#standardsetcontroller-methods)**  


## StandardSetController Constructors

The following are constructors for `StandardSetController`.

-   **[StandardSetController(queryLocator)](#standardsetcontrollerquerylocator)**  


    Creates an instance of the `ApexPages.StandardSetController` class for the list of objects returned by the query locator.

-   **[StandardSetController(controllerSObjects)](#standardsetcontrollercontrollersobjects)**  


    Creates an instance of the `ApexPages.StandardSetController` class for the specified list of standard or custom objects.


### StandardSetController(queryLocator)

Creates an instance of the `ApexPages.StandardSetController` class for the list of objects returned by the query locator.

#### Signature

`public StandardSetController(Database.QueryLocator queryLocator)`



#### Parameters

-   **_queryLocator_**: Type: [Database.QueryLocator](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/querylocator/apex-methods-system-database-batch.md#querylocator-class) A query locator representing a list of sObjects.

### StandardSetController(controllerSObjects)

Creates an instance of the `ApexPages.StandardSetController` class for the specified list of standard or custom objects.

#### Signature

`public StandardSetController(List<sObject> controllerSObjects)`



#### Parameters

-   **_controllerSObjects_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-methods)\> A List of standard or custom objects.

#### Example


```apex
List<account> accountList = [SELECT Name FROM Account WITH USER_MODE LIMIT 20];
ApexPages.StandardSetController ssc = new ApexPages.StandardSetController(accountList);
```

## StandardSetController Methods

The following are methods for `StandardSetController`. All are instance methods.

-   **[cancel()](#cancel)**  


    Returns the PageReference of the original page, if known, or the home page.

-   **[first()](#first)**  


    Changes the set of records that the controller returns to the first page of records.

-   **[getCompleteResult()](#getcompleteresult)**  


    Indicates whether there are more records in the set than the maximum record limit. If this is false, there are more records than you can process using the list controller. The maximum record limit is 10,000 records.

-   **[getFilterId()](#getfilterid)**  


    Returns the ID of the filter that is currently in context.

-   **[getHasNext()](#gethasnext)**  


    Indicates whether there are more records after the current page set.

-   **[getHasPrevious()](#gethasprevious)**  


    Indicates whether there are more records before the current page set.

-   **[getListViewOptions()](#getlistviewoptions)**  


    Returns a list of the listviews available to the current user.

-   **[getPageNumber()](#getpagenumber)**  


    Returns the page number of the current page set. Note that the first page returns 1.

-   **[getPageSize()](#getpagesize)**  


    Returns the number of records included in each page set.

-   **[getRecord()](#getrecord)**  


    Returns the sObject that represents the changes to the selected records. This retrieves the prototype object contained within the class, and is used for performing mass updates.

-   **[getRecords()](#getrecords)**  


    Returns the list of sObjects in the current page set. This list is immutable, i.e. you can't call `clear`() on it.

-   **[getResultSize()](#getresultsize)**  


    Returns the number of records in the set.

-   **[getSelected()](#getselected)**  


    Returns the list of sObjects that have been selected.

-   **[last()](#last)**  


    Changes the set of records that the controller returns to the last page of records.

-   **[next()](#next)**  


    Changes the set of records that the controller returns to the next page of records.

-   **[previous()](#previous)**  


    Changes the set of records that the controller returns to the previous page of records.

-   **[save()](#save)**  


    Inserts new records or updates existing records that have been changed. After this operation is finished, it returns a PageReference to the original page, if known, or the home page.

-   **[setFilterID(filterId)](#setfilteridfilterid)**  


    Sets the filter ID of the controller.

-   **[setpageNumber(pageNumber)](#setpagenumberpagenumber)**  


    Sets the page number.

-   **[setPageSize(pageSize)](#setpagesizepagesize)**  


    Sets the number of records in each page set.

-   **[setSelected(selectedRecords)](#setselectedselectedrecords)**  


    Set the selected records to the records specified in the _selectedRecords_ argument.


### cancel()

Returns the PageReference of the original page, if known, or the home page.

#### Signature

`public System.PageReference cancel()`





#### Return Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md)

**See Also**  


-   [*Visualforce Developer Guide*: Standard List Controller Actions](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_actions.htm)

### `first()`

Changes the set of records that the controller returns to the first page of records.

#### Signature

`public Void first()`





#### Return Value

Type: Void

**See Also**  


-   [*Visualforce Developer Guide*: Standard List Controller Actions](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_actions.htm)

### getCompleteResult()

Indicates whether there are more records in the set than the maximum record limit. If this is false, there are more records than you can process using the list controller. The maximum record limit is 10,000 records.

#### Signature

`public Boolean getCompleteResult()`





#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getFilterId()

Returns the ID of the filter that is currently in context.

**note:** The `getFilterID()` method doesn’t support list views without filter IDs, such as the Recently Viewed list view. In these cases, the method returns the first filter ID of the object’s available list views. If called within an `<apex:enhancedList>` component, the method returns the filter ID of the last used list view.

#### Signature

`public String getFilterId()`





#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

**See Also**  


-   [*Visualforce Developer Guide*: Standard List Controller Actions](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_actions.htm)
-   [*Visualforce Developer Guide*: List Views with Standard List Controllers](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_list_views.htm)

### getHasNext()

Indicates whether there are more records after the current page set.

#### Signature

`public Boolean getHasNext()`





#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getHasPrevious()

Indicates whether there are more records before the current page set.

#### Signature

`public Boolean getHasPrevious()`





#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getListViewOptions()

Returns a list of the listviews available to the current user.

#### Signature

`public System.SelectOption getListViewOptions()`





#### Return Value

Type: [System.SelectOption](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/selectoption/apex-pages-selectoption.md#selectoption-class)[]

**See Also**  


-   [*Visualforce Developer Guide*: Standard List Controller Actions](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_actions.htm)
-   [*Visualforce Developer Guide*: List Views with Standard List Controllers](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_list_views.htm)

### getPageNumber()

Returns the page number of the current page set. Note that the first page returns 1.

#### Signature

`public Integer getPageNumber()`





#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getPageSize()

Returns the number of records included in each page set.

#### Signature

`public Integer getPageSize()`





#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getRecord()

Returns the sObject that represents the changes to the selected records. This retrieves the prototype object contained within the class, and is used for performing mass updates.

#### Signature

`public sObject getRecord()`





#### Return Value

Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)

**See Also**  


-   [*Visualforce Developer Guide*: Building a Custom List Controller](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_custom_list_controller.htm)

### getRecords()

Returns the list of sObjects in the current page set. This list is immutable, i.e. you can't call `clear`() on it.

#### Signature

`public sObject[] getRecords()`





#### Return Value

Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)[]

**See Also**  


-   [*Visualforce Developer Guide*: Building a Custom List Controller](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_custom_list_controller.htm)

### getResultSize()

Returns the number of records in the set.

#### Signature

`public Integer getResultSize()`





#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getSelected()

Returns the list of sObjects that have been selected.

#### Signature

`public sObject[] getSelected()`





#### Return Value

Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)[]

### `last()`

Changes the set of records that the controller returns to the last page of records.

#### Signature

`public Void last()`





#### Return Value

Type: Void

**See Also**  


-   [*Visualforce Developer Guide*: Standard List Controller Actions](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_actions.htm)

### `next()`

Changes the set of records that the controller returns to the next page of records.

#### Signature

`public Void next()`





#### Return Value

Type: Void

**See Also**  


-   [*Visualforce Developer Guide*: Standard List Controller Actions](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_actions.htm)

### `previous()`

Changes the set of records that the controller returns to the previous page of records.

#### Signature

`public Void previous()`





#### Return Value

Type: Void

**See Also**  


-   [*Visualforce Developer Guide*: Standard List Controller Actions](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_actions.htm)

### save()

Inserts new records or updates existing records that have been changed. After this operation is finished, it returns a PageReference to the original page, if known, or the home page.

#### Signature

`public System.PageReference save()`





#### Return Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md)

**See Also**  


-   [*Visualforce Developer Guide*: Standard List Controller Actions](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_actions.htm)

### setFilterID(filterId)

Sets the filter ID of the controller.

#### Signature

`public Void setFilterID(String filterId)`





#### Parameters

-   **_filterId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setpageNumber(pageNumber)

Sets the page number.

#### Signature

`public Void setpageNumber(Integer pageNumber)`





#### Parameters

-   **_pageNumber_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: Void

### setPageSize(pageSize)

Sets the number of records in each page set.

#### Signature

`public Void setPageSize(Integer pageSize)`





#### Parameters

-   **_pageSize_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: Void

### `setSelected(selectedRecords)`

Set the selected records to the records specified in the _selectedRecords_ argument.

#### Signature

`public Void setSelected(sObject[] selectedRecords)`





#### Parameters

-   **_selectedRecords_**: Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)[]

#### Return Value

Type: Void

#### Usage

Use the `setSelected()` method in your Apex controller or controller extension to manually set the records displayed on a Visualforce page. The `setSelected()` method overwrites any previously selected records with the records specified in the _selectedRecords_ argument.

#### Example

`AccountNamePage` shows a table of account names. `MyControllerExtension`’s constructor contains a SOQL query that returns a list of accounts. This list is passed into `setSelected()` so that the account records in the list are selected and displayed in the table.


```apex
<!-- AccountNamePage.page -->
<apex:page standardController="Account" recordSetVar="accounts" extensions="MyControllerExtension">
    <apex:pageBlock>
        <apex:pageBlockTable value="{!accounts}" var="acc">
            <apex:column value="{!acc.name}"/>
        </apex:pageBlockTable>
    </apex:pageBlock>
</apex:page>


// MyControllerExtension.cls
public with sharing class MyControllerExtension {
    private ApexPages.StandardSetController setController;

    public MyControllerExtension(ApexPages.StandardSetController setController) {
        this.setController = setController;
        
        Account [] records = [SELECT Id, Name FROM Account WITH USER_MODE LIMIT 30];
        setController.setSelected(records);
    }
}

```

**See Also**  


-   [*Visualforce Developer Guide*: Accessing Data with List Controllers](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_sosc_access_data.htm)

