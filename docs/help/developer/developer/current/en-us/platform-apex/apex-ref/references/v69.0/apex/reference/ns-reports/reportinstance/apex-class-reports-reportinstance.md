---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e1423e46f60651a1f6dbd4b705a67ddb9695a745121c272bd357f977bdd2485
title: ReportInstance Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reportinstance/apex-class-reports-reportinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5624fa22703685209e26acef0a3af15461ef10c52cd3e9eba6d9fa563aa269cf
products:
  - Salesforce Platform
---

# ReportInstance Class

Returns an instance of a report that was run asynchronously. Retrieves the results for that instance.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## ReportInstance Methods

The following are methods for `ReportInstance`. All are instance methods.

-   **[getCompletionDate()](#getcompletiondate)**  


    Returns the date and time when the instance of the report finished running. The completion date is available only if the report instance ran successfully or couldn’t be run because of an error. Date and time information is in ISO-8601 format.

-   **[getId()](#getid)**  


    Returns the unique ID for an instance of a report that was run asynchronously.

-   **[getOwnerId()](#getownerid)**  


    Returns the ID of the user who created the report instance.

-   **[getReportId()](#getreportid)**  


    Returns the unique ID of the report this instance is based on.

-   **[getReportResults()](#getreportresults)**  


    Retrieves results for an instance of an asynchronous report. When you request your report, you can specify whether to summarize data or include details.

-   **[getRequestDate()](#getrequestdate)**  


    Returns the date and time when an instance of the report was run. Date and time information is in ISO-8601 format.

-   **[getStatus()](#getstatus)**  


    Returns the status of a report.


### getCompletionDate()

Returns the date and time when the instance of the report finished running. The completion date is available only if the report instance ran successfully or couldn’t be run because of an error. Date and time information is in ISO-8601 format.

#### Syntax

`public Datetime getCompletionDate()`



#### Return Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### getId()

Returns the unique ID for an instance of a report that was run asynchronously.

#### Syntax

`public Id getId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getOwnerId()

Returns the ID of the user who created the report instance.

#### Syntax

`public Id getOwnerId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getReportId()

Returns the unique ID of the report this instance is based on.

#### Syntax

`public Id getReportId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getReportResults()

Retrieves results for an instance of an asynchronous report. When you request your report, you can specify whether to summarize data or include details.

#### Syntax

`public Reports.ReportResults getReportResults()`



#### Return Value

Type: [Reports.ReportResults](https://developer.salesforce.com/docs/platform/apex-ref/references/reportresults/apex-class-reports-reportresults.md#reportresults-class)

### getRequestDate()

Returns the date and time when an instance of the report was run. Date and time information is in ISO-8601 format.

#### Syntax

`public Datetime getRequestDate()`



#### Return Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### getStatus()

Returns the status of a report.

#### Syntax

`public String getStatus()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

-   `New` if the report run was recently triggered through a request.
-   `Success` if the report ran.
-   `Running` if the report is being run.
-   `Error` if the report run failed. The instance of a report run can return an error if, for example, your permission to access the report was removed after you requested the run.

