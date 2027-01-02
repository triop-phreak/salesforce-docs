---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6d8d5cfb2893009b11cf7e12cb03052b4f815281f357c4557e09e5997a10a83
title: ReportTypeMetadata Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reporttypemetadata/apex-class-reports-reporttypemetadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reporttypemetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48ca8f03926d6a6cc6f5c433fab537ef279873dfe97d18b3f7e3783f5a83dc39
products:
  - Salesforce Platform
---

# ReportTypeMetadata Class

Contains report type metadata, which gives you information about the fields that are available in each section of the report type, plus filter information for those fields.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[ReportTypeMetadata Methods](#reporttypemetadata-methods)**  


## ReportTypeMetadata Methods

The following are methods for `ReportTypeMetadata`. All are instance methods.

-   **[getCategories()](#getcategories)**  


    Returns all fields in the report type. The fields are organized by section.

-   **[getDivisionInfo()](#getdivisioninfo)**  


    Returns the default division and a list of all possible divisions that can be applied to this type of report.

-   **[getScopeInfo()](#getscopeinfo)**  


    Returns information about the scopes that can be applied to this type of report.

-   **[getStandardDateFilterDurationGroups()](#getstandarddatefilterdurationgroups)**  


    Returns information about the standard date filter groupings that can be applied to this type of report. Standard date filter groupings include Calendar Year, Calendar Quarter, Calendar Month, Calendar Week, Fiscal Year, Fiscal Quarter, Day and a custom value based on a user-defined date range.

-   **[getStandardFilterInfos()](#getstandardfilterinfos)**  


    Returns information about standard date filters that can be applied to this type of report.


### getCategories()

Returns all fields in the report type. The fields are organized by section.

#### Syntax

`public LIST<Reports.ReportTypeColumnCategory> getCategories()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.ReportTypeColumnCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/reporttypecolumncategory/apex-class-reports-reporttypecolumncategory.md#reporttypecolumncategory-class)>

### getDivisionInfo()

Returns the default division and a list of all possible divisions that can be applied to this type of report.

#### Signature

`public Reports.ReportDivisionInfo getDivisionInfo()`



#### Return Value

Type: [Reports.ReportDivisionInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/reportdivisioninfo/apex-class-reports-reportdivisioninfo.md#reportdivisioninfo-class)

### getScopeInfo()

Returns information about the scopes that can be applied to this type of report.

#### Signature

`public Reports.ReportScopeInfo getScopeInfo()`



#### Return Value

Type: [Reports.ReportScopeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/reportscopeinfo/apex-class-reports-reportscopeinfo.md#reportscopeinfo-class)

### getStandardDateFilterDurationGroups()

Returns information about the standard date filter groupings that can be applied to this type of report. Standard date filter groupings include Calendar Year, Calendar Quarter, Calendar Month, Calendar Week, Fiscal Year, Fiscal Quarter, Day and a custom value based on a user-defined date range.

#### Signature

`public List<Reports.StandardDateFilterDurationGroup> getStandardDateFilterDurationGroups()`



#### Return Value

Type: List\<[Reports.StandardDateFilterDurationGroup](https://developer.salesforce.com/docs/platform/apex-ref/references/standarddatefilterdurationgroup/apex-class-reports-standarddatefilterdurationgroup.md#standarddatefilterdurationgroup-class)>

### getStandardFilterInfos()

Returns information about standard date filters that can be applied to this type of report.

#### Signature

`public Map<String,Reports.StandardFilterInfo> getStandardFilterInfos()`



#### Return Value

Type: Map\<String,[Reports.StandardFilterInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/standardfilterinfo/apex-class-reports-standardfilterinfo.md#standardfilterinfo-class)>

